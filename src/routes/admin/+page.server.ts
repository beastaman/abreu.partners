import type { PageServerLoad } from './$types';
import { Submission, SubmissionStatus } from '$lib/server/models';
import { error, redirect } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/auth';

export const load: PageServerLoad = async ({ locals, url }) => {
  // Check authentication and admin privileges
  if (!locals.isAuthenticated || !locals.user || !requireAdmin(locals.user)) {
    const redirectUrl = `/admin/login?redirectTo=${encodeURIComponent(url.pathname + url.search)}`;
    throw redirect(302, redirectUrl);
  }
  try {
    // Fetch all submissions, sorted by most recent first
    const submissions = await Submission.find({})
      .sort({ submittedAt: -1 })
      .lean()
      .exec();

    // Get status counts for dashboard stats
    const statusCounts = await Submission.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Format status counts into a more usable object
    const stats = {
      total: submissions.length,
      pending: 0,
      reviewing: 0,
      contacted: 0,
      qualified: 0,
      disqualified: 0,
      closed: 0
    };

    statusCounts.forEach(stat => {
      if (stat._id in stats) {
        stats[stat._id as keyof typeof stats] = stat.count;
      }
    });

    return {
      submissions: JSON.parse(JSON.stringify(submissions)), // Convert MongoDB documents to plain objects
      stats
    };
  } catch (err) {
    console.error('Error loading submissions:', err);
    throw error(500, 'Failed to load submissions');
  }
};
