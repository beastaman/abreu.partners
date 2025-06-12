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

// GET /admin/api/submissions/[id] - Get individual submission
export const GET: RequestHandler = async ({ params, locals }) => {
  checkAuth(locals);
  try {
    const { id } = params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw error(400, 'Invalid submission ID');
    }

    const submission = await Submission.findById(id).lean().exec();
    
    if (!submission) {
      throw error(404, 'Submission not found');
    }

    return json({
      success: true,
      data: JSON.parse(JSON.stringify(submission))
    });
  } catch (err) {
    console.error('Error fetching submission:', err);
    if (err instanceof Error && 'status' in err) {
      throw err;
    }
    throw error(500, 'Failed to fetch submission');
  }
};

// PUT /admin/api/submissions/[id] - Update submission
export const PUT: RequestHandler = async ({ params, request, locals }) => {
  checkAuth(locals);
  try {
    const { id } = params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw error(400, 'Invalid submission ID');
    }

    const updateData = await request.json();
    
    // Validate status if provided
    if (updateData.status && !Object.values(SubmissionStatus).includes(updateData.status)) {
      throw error(400, 'Invalid status value');
    }

    // Validate funding amount if provided
    if (updateData.estimatedFundingAmount !== undefined) {
      const amount = Number(updateData.estimatedFundingAmount);
      if (isNaN(amount) || amount < 0) {
        throw error(400, 'Invalid funding amount');
      }
      updateData.estimatedFundingAmount = amount;
    }

    // Handle notes array - add new note instead of replacing all
    if (updateData.newNote && updateData.newNote.trim()) {
      const existingSubmission = await Submission.findById(id);
      if (!existingSubmission) {
        throw error(404, 'Submission not found');
      }
      
      updateData.notes = [...(existingSubmission.notes || []), updateData.newNote.trim()];
      delete updateData.newNote;
    }

    // Update the updatedAt timestamp
    updateData.updatedAt = new Date();

    const updatedSubmission = await Submission.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).lean().exec();

    if (!updatedSubmission) {
      throw error(404, 'Submission not found');
    }

    return json({
      success: true,
      message: 'Submission updated successfully',
      data: JSON.parse(JSON.stringify(updatedSubmission))
    });
  } catch (err) {
    console.error('Error updating submission:', err);
    if (err instanceof Error && 'status' in err) {
      throw err;
    }
    throw error(500, 'Failed to update submission');
  }
};

// DELETE /admin/api/submissions/[id] - Delete submission
export const DELETE: RequestHandler = async ({ params, locals }) => {
  checkAuth(locals);
  try {
    const { id } = params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw error(400, 'Invalid submission ID');
    }

    const deletedSubmission = await Submission.findByIdAndDelete(id).lean().exec();
    
    if (!deletedSubmission) {
      throw error(404, 'Submission not found');
    }

    return json({
      success: true,
      message: 'Submission deleted successfully',
      data: { id }
    });
  } catch (err) {
    console.error('Error deleting submission:', err);
    if (err instanceof Error && 'status' in err) {
      throw err;
    }
    throw error(500, 'Failed to delete submission');
  }
}; 