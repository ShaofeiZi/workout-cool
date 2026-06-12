"use client";

import { ReactNode } from "react";

import { areAdsEnabled } from "@/shared/lib/commercialization-client";
import { useUserSubscription } from "@/features/ads/hooks/useUserSubscription";

interface AdWrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
  forceShow?: boolean;
}

export function AdWrapper({ children, fallback = null, forceShow = false }: AdWrapperProps) {
  const { isPremium, isPending } = useUserSubscription();

  if (!areAdsEnabled()) {
    return null;
  }

  // Show ads in development to preview layout
  if (process.env.NODE_ENV === "development") {
    return <>{children}</>;
  }

  // Force show ads in development if forceShow is true
  if (forceShow) {
    return <>{children}</>;
  }

  // Don't show ads while loading to prevent layout shift
  if (isPending) {
    return <>{fallback}</>;
  }

  // TODO: don't show ads to self hosted users
  // Don't show ads to premium users
  if (isPremium) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
