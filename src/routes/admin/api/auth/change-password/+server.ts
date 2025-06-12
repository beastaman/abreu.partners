import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { User } from '$lib/server/models';
import { requireAdmin, verifyPassword, hashPassword } from '$lib/server/auth';

export const POST: RequestHandler = async ({ request, locals }) => {
  try {
    // Check authentication
    if (!locals.isAuthenticated || !locals.user || !requireAdmin(locals.user)) {
      throw error(401, 'Unauthorized - Admin access required');
    }

    const { currentPassword, newPassword, confirmPassword } = await request.json();

    // Validate input
    if (!currentPassword || !newPassword || !confirmPassword) {
      return json({
        success: false,
        error: 'All fields are required'
      }, { status: 400 });
    }

    if (newPassword !== confirmPassword) {
      return json({
        success: false,
        error: 'New passwords do not match'
      }, { status: 400 });
    }

    if (newPassword.length < 6) {
      return json({
        success: false,
        error: 'New password must be at least 6 characters long'
      }, { status: 400 });
    }

    if (newPassword === currentPassword) {
      return json({
        success: false,
        error: 'New password must be different from current password'
      }, { status: 400 });
    }

    // Get current user from database
    const user = await User.findById((locals.user as any)._id);
    if (!user) {
      throw error(404, 'User not found');
    }

    // Verify current password
    const isCurrentPasswordValid = await verifyPassword(currentPassword, user.password);
    if (!isCurrentPasswordValid) {
      return json({
        success: false,
        error: 'Current password is incorrect'
      }, { status: 400 });
    }

    // Hash new password
    const hashedNewPassword = await hashPassword(newPassword);

    // Update password in database
    user.password = hashedNewPassword;
    await user.save();

    return json({
      success: true,
      message: 'Password changed successfully'
    });

  } catch (err) {
    console.error('Error changing password:', err);
    if (err instanceof Error && 'status' in err) {
      throw err;
    }
    return json({
      success: false,
      error: 'Failed to change password'
    }, { status: 500 });
  }
}; 