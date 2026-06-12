"use client";

import { arePremiumGatesEnabled } from "@/shared/lib/commercialization-client";
import { useSession } from "@/features/auth/lib/auth-client";

export function useUserSubscription() {
  const { data: session, ...rest } = useSession();
  const isPremium = !arePremiumGatesEnabled() || session?.user?.isPremium || false;

  return { isPremium, ...rest };
}
