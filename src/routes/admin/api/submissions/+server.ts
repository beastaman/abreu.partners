import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { Submission, SubmissionStatus } from '$lib/server/models';
import { requireAdmin } from '$lib/server/auth';
import mongoose from 'mongoose';

// Helper function to check authentication
function checkAuth(locals: any) {
  if (!locals.isAuthenticated || !locals.user || !requireAdmin(locals.user)) {
    throw error(401, 'Unauthorized - Admin access required');
  }
}

// POST /admin/api/submissions - Bulk operations
export const POST: RequestHandler = async ({ request, locals }) => {
  checkAuth(locals);
  try {
    const { action, ids, updateData } = await request.json();

    if (!action || !Array.isArray(ids) || ids.length === 0) {
      throw error(400, 'Invalid request: action and ids array required');
    }

    // Validate all IDs
    const invalidIds = ids.filter(id => !mongoose.Types.ObjectId.isValid(id));
    if (invalidIds.length > 0) {
      throw error(400, `Invalid submission IDs: ${invalidIds.join(', ')}`);
    }

    switch (action) {
      case 'bulk_update':
        if (!updateData) {
          throw error(400, 'Update data required for bulk update');
        }

        // Validate status if provided
        if (updateData.status && !Object.values(SubmissionStatus).includes(updateData.status)) {
          throw error(400, 'Invalid status value');
        }

        // Add updatedAt timestamp
        updateData.updatedAt = new Date();

        const updateResult = await Submission.updateMany(
          { _id: { $in: ids } },
          { $set: updateData }
        );

        return json({
          success: true,
          message: `Successfully updated ${updateResult.modifiedCount} submissions`,
          data: {
            matched: updateResult.matchedCount,
            modified: updateResult.modifiedCount
          }
        });

      case 'bulk_delete':
        const deleteResult = await Submission.deleteMany({ _id: { $in: ids } });

        return json({
          success: true,
          message: `Successfully deleted ${deleteResult.deletedCount} submissions`,
          data: {
            deleted: deleteResult.deletedCount
          }
        });

      case 'bulk_assign':
        if (!updateData?.assignedTo) {
          throw error(400, 'assignedTo field required for bulk assignment');
        }

        const assignResult = await Submission.updateMany(
          { _id: { $in: ids } },
          { 
            $set: { 
              assignedTo: updateData.assignedTo,
              updatedAt: new Date()
            }
          }
        );

        return json({
          success: true,
          message: `Successfully assigned ${assignResult.modifiedCount} submissions to ${updateData.assignedTo}`,
          data: {
            matched: assignResult.matchedCount,
            modified: assignResult.modifiedCount
          }
        });

      default:
        throw error(400, `Unknown action: ${action}`);
    }
  } catch (err) {
    console.error('Error in bulk operations:', err);
    if (err instanceof Error && 'status' in err) {
      throw err;
    }
    throw error(500, 'Failed to perform bulk operation');
  }
};

// GET /admin/api/submissions - Get submissions with advanced filtering
export const GET: RequestHandler = async ({ url, locals }) => {
  checkAuth(locals);
  try {
    const searchParams = url.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;

    // Build query filters
    const query: any = {};
    
    if (searchParams.get('status')) {
      query.status = searchParams.get('status');
    }
    
    if (searchParams.get('assignedTo')) {
      query.assignedTo = searchParams.get('assignedTo');
    }

    if (searchParams.get('search')) {
      const searchTerm = searchParams.get('search');
      query.$or = [
        { firstName: { $regex: searchTerm, $options: 'i' } },
        { lastName: { $regex: searchTerm, $options: 'i' } },
        { email: { $regex: searchTerm, $options: 'i' } },
        { company: { $regex: searchTerm, $options: 'i' } }
      ];
    }

    // Date range filtering
    if (searchParams.get('startDate') || searchParams.get('endDate')) {
      query.submittedAt = {};
      if (searchParams.get('startDate')) {
        query.submittedAt.$gte = new Date(searchParams.get('startDate')!);
      }
      if (searchParams.get('endDate')) {
        query.submittedAt.$lte = new Date(searchParams.get('endDate')!);
      }
    }

    // Get total count for pagination
    const total = await Submission.countDocuments(query);
    
    // Get submissions with pagination
    const submissions = await Submission.find(query)
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()
      .exec();

    return json({
      success: true,
      data: {
        submissions: JSON.parse(JSON.stringify(submissions)),
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    console.error('Error fetching submissions:', err);
    throw error(500, 'Failed to fetch submissions');
  }
}; 