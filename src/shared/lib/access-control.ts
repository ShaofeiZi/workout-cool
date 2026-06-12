/**
 * Access control utilities for program sessions
 * Determines user access based on authentication and premium status
 */

export interface AccessControlContext {
  isAuthenticated: boolean;
  isPremium: boolean;
  isSessionPremium: boolean;
  isPremiumGateEnabled?: boolean;
}

export type AccessAction = 
  | "allow" 
  | "require_auth" 
  | "require_premium";

/**
 * Determines what action should be taken based on user status and session requirements
 */
export function getSessionAccess(context: AccessControlContext): AccessAction {
  const { isAuthenticated, isPremium, isSessionPremium, isPremiumGateEnabled = false } = context;

  // Rule 1: Not authenticated -> require auth
  if (!isAuthenticated) {
    return "require_auth";
  }

  // Rule 2: Authenticated + free session, or disabled premium gates -> allow
  if (isAuthenticated && (!isSessionPremium || !isPremiumGateEnabled)) {
    return "allow";
  }

  // Rule 3: Authenticated + premium session + no subscription -> require premium
  if (isAuthenticated && isSessionPremium && !isPremium) {
    return "require_premium";
  }

  // Rule 4: Authenticated + premium session + has subscription -> allow
  if (isAuthenticated && isSessionPremium && isPremium) {
    return "allow";
  }

  // Fallback (should not happen)
  return "require_auth";
}

/**
 * Helper to check if user can start the session
 */
export function canStartSession(context: AccessControlContext): boolean {
  return getSessionAccess(context) === "allow";
}
