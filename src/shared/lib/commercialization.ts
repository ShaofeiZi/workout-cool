import { resolveCommercializationConfig } from "./commercialization-config";

import { env } from "@/env";


export function getCommercializationConfig() {
  return resolveCommercializationConfig({
    billingMode: env.NEXT_PUBLIC_BILLING_MODE,
    enableCommercialFeatures: env.NEXT_PUBLIC_ENABLE_COMMERCIAL_FEATURES,
    showAds: env.NEXT_PUBLIC_SHOW_ADS,
  });
}

export function isBillingEnabled() {
  return getCommercializationConfig().isBillingEnabled;
}

export function isCommercializationEnabled() {
  return getCommercializationConfig().isCommercializationEnabled;
}

export function arePremiumGatesEnabled() {
  return getCommercializationConfig().arePremiumGatesEnabled;
}

export function areAdsEnabled() {
  return getCommercializationConfig().areAdsEnabled;
}
