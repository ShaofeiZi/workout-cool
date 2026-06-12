import { resolveCommercializationConfig } from "./commercialization-config";

import { env } from "@/env";

export function isCommercializationEnabled() {
  return getClientCommercializationConfig().isCommercializationEnabled;
}

export function arePremiumGatesEnabled() {
  return getClientCommercializationConfig().arePremiumGatesEnabled;
}

export function areAdsEnabled() {
  return getClientCommercializationConfig().areAdsEnabled;
}

export function getClientCommercializationConfig() {
  return resolveCommercializationConfig({
    billingMode: env.NEXT_PUBLIC_BILLING_MODE,
    enableCommercialFeatures: env.NEXT_PUBLIC_ENABLE_COMMERCIAL_FEATURES,
    showAds: env.NEXT_PUBLIC_SHOW_ADS,
  });
}
