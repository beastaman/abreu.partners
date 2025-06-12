import type { PageServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';
import { invalidateSession } from '$lib/server/auth';

const COOKIE_NAME = 'carlos_cookie';

export const load: PageServerLoad = async ({ locals, cookies }) => {
  // Invalidate session if it exists
  if (locals.session?.sessionId) {
    try {
      await invalidateSession(locals.session.sessionId);
    } catch (error) {
      console.error('Error invalidating session:', error);
    }
  }

  // Clear session data from locals
  locals.session = null;
  locals.user = null;
  locals.isAuthenticated = false;

  // Clear the session cookie
  cookies.delete(COOKIE_NAME, { path: '/' });

  // Redirect to login page
  throw redirect(302, '/admin/login?message=logged-out');
}; 