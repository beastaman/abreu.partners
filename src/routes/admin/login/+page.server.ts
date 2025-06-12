import type { PageServerLoad, Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { validateLogin, createAuthenticatedSession } from '$lib/server/auth';
import { requireAdmin } from '$lib/server/auth';
import { dev } from '$app/environment';

const COOKIE_NAME = 'carlos_cookie';
const COOKIE_OPTIONS = {
  path: '/',
  httpOnly: true,
  secure: !dev, // Set to true in production
  sameSite: 'strict' as const,
  maxAge: 60 * 60 * 24 * 7 // 7 days
};

export const load: PageServerLoad = async ({ locals, url }) => {
  // If user is already authenticated and is admin, redirect to admin dashboard
  if (locals.isAuthenticated && locals.user && requireAdmin(locals.user)) {
    const redirectTo = url.searchParams.get('redirectTo') || '/admin';
    throw redirect(302, redirectTo);
  }

  return {
    // Return any data needed for the login form
  };
};

export const actions: Actions = {
  login: async ({ request, cookies, locals, getClientAddress, url }) => {
    let redirectTo = url.searchParams.get('redirectTo') || '/admin';
    
    try {
      const formData = await request.formData();
      const usernameOrEmail = formData.get('username') as string;
      const password = formData.get('password') as string;

      // Validate input
      if (!usernameOrEmail || !password) {
        return fail(400, {
          error: 'Username/email and password are required',
          username: usernameOrEmail
        });
      }

      if (usernameOrEmail.length < 3 || password.length < 3) {
        return fail(400, {
          error: 'Invalid username/email or password format',
          username: usernameOrEmail
        });
      }

      // Validate login credentials
      const user = await validateLogin(usernameOrEmail, password);
      
      if (!user) {
        return fail(400, {
          error: 'Invalid username/email or password',
          username: usernameOrEmail
        });
      }

      // Check if user has admin access
      if (!requireAdmin(user)) {
        return fail(403, {
          error: 'Access denied. Admin privileges required.',
          username: usernameOrEmail
        });
      }

      // Create authenticated session
      const session = await createAuthenticatedSession(
        (user as any)._id.toString(),
        request.headers.get('user-agent') || undefined,
        getClientAddress(),
        url.pathname
      );

      // Set session cookie
      cookies.set(COOKIE_NAME, session.sessionId, COOKIE_OPTIONS);

      // Update locals for immediate use
      locals.session = session;
      locals.user = user;
      locals.isAuthenticated = true;

    } catch (error) {
      console.error('Login error:', error);
      
      // Handle redirect errors (these are actually successful logins)
      if (error instanceof Error && 'status' in error && (error as any).status === 302) {
        throw error;
      }

      return fail(500, {
        error: 'An error occurred during login. Please try again.',
        username: ''
      });
    }

    // Redirect to admin dashboard or specified redirect URL
    throw redirect(302, redirectTo);
  }
}; 