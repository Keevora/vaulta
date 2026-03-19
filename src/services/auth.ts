/**
 * Clean Auth Helpers
 * Uses Supabase auth directly - no duplicates
 */

import { supabase } from './supabase';
import type { User, Session } from '@supabase/supabase-js';

/**
 * Get current session token from Supabase storage
 */
export function getSessionToken(): string | null {
  if (typeof window === 'undefined') return null;
  // Supabase stores in localStorage as 'sb-<project>-auth-token'
  return localStorage.getItem('sb-ptscdexgkveqrekosjmx-auth-token') || null;
}

/**
 * Clear all auth data
 */
export function clearAuthData(): void {
  if (typeof window === 'undefined') return;
  // Clear Supabase tokens + app data
  localStorage.removeItem('sb-ptscdexgkveqrekosjmx-auth-token');
  // Clear any app-specific storage
  localStorage.removeItem('keevora.user');
  localStorage.removeItem('signup_otp');
  localStorage.removeItem('signup_email');
}

/**
 * Use Supabase directly for auth:
 * supabase.auth.signInWithPassword()
 * supabase.auth.signUp()
 * supabase.auth.signOut()
 * supabase.auth.getUser()
 */

export default {
  getSessionToken,
  clearAuthData,
};

export type { User, Session } from '@supabase/supabase-js';

