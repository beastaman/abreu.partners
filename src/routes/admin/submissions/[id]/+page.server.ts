import type { PageServerLoad, Actions } from './$types';
import { Submission, SubmissionStatus } from '$lib/server/models';
import { error, fail, redirect } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/auth';
import mongoose from 'mongoose';

export const load: PageServerLoad = async ({ params, locals, url }) => {
  // Check authentication and admin privileges
  if (!locals.isAuthenticated || !locals.user || !requireAdmin(locals.user)) {
    const redirectUrl = `/admin/login?redirectTo=${encodeURIComponent(url.pathname + url.search)}`;
    throw redirect(302, redirectUrl);
  }
  try {
    const { id } = params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw error(400, 'Invalid submission ID');
    }

    const submission = await Submission.findById(id).lean().exec();
    
    if (!submission) {
      throw error(404, 'Submission not found');
    }

    return {
      submission: JSON.parse(JSON.stringify(submission))
    };
  } catch (err) {
    console.error('Error loading submission:', err);
    if (err instanceof Error && 'status' in err) {
      throw err;
    }
    throw error(500, 'Failed to load submission');
  }
};

export const actions: Actions = {
  update: async ({ request, params }) => {
    try {
      const { id } = params;
      
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return fail(400, { error: 'Invalid submission ID' });
      }

      const formData = await request.formData();
      const updateData: any = {};

      // Handle form fields
      const fields = [
        'status', 'assignedTo', 'estimatedFundingAmount', 'followUpDate',
        'creditScore', 'negativeMarks', 'creditLimits', 'creditUtilization'
      ];

      fields.forEach(field => {
        const value = formData.get(field);
        if (value !== null && value !== '') {
          if (field === 'estimatedFundingAmount') {
            const amount = Number(value);
            if (!isNaN(amount) && amount >= 0) {
              updateData[field] = amount;
            }
          } else if (field === 'followUpDate') {
            if (value) {
              updateData[field] = new Date(value as string);
            }
          } else {
            updateData[field] = value;
          }
        }
      });

      // Handle new note
      const newNote = formData.get('newNote');
      if (newNote && typeof newNote === 'string' && newNote.trim()) {
        const existingSubmission = await Submission.findById(id);
        if (!existingSubmission) {
          return fail(404, { error: 'Submission not found' });
        }
        
        updateData.notes = [...(existingSubmission.notes || []), newNote.trim()];
      }

      // Validate status
      if (updateData.status && !Object.values(SubmissionStatus).includes(updateData.status)) {
        return fail(400, { error: 'Invalid status value' });
      }

      // Update timestamp
      updateData.updatedAt = new Date();

      const updatedSubmission = await Submission.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
      );

      if (!updatedSubmission) {
        return fail(404, { error: 'Submission not found' });
      }

      return { success: true, message: 'Submission updated successfully' };
    } catch (err) {
      console.error('Error updating submission:', err);
      return fail(500, { error: 'Failed to update submission' });
    }
  },

  delete: async ({ params }) => {
    try {
      const { id } = params;
      
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return fail(400, { error: 'Invalid submission ID' });
      }

      const deletedSubmission = await Submission.findByIdAndDelete(id);
      
      if (!deletedSubmission) {
        return fail(404, { error: 'Submission not found' });
      }

      throw redirect(302, '/admin?deleted=true');
    } catch (err) {
      if (err instanceof Error && 'status' in err) {
        throw err;
      }
      console.error('Error deleting submission:', err);
      return fail(500, { error: 'Failed to delete submission' });
    }
  }
}; 