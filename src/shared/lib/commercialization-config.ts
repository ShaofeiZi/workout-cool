export const BILLING_MODES = ["DISABLED", "LICENSE_KEY", "SUBSCRIPTION", "FREEMIUM"] as const;

export type BillingMode = (typeof BILLING_MODES)[number];

export interface CommercializationConfigInput {
  billingMode?: BillingMode;
  enableCommercialFeatures?: boolean;
  showAds?: boolean;
}

export interface CommercializationConfig {
  billingMode: BillingMode;
  isBillingEnabled: boolean;
  isCommercializationEnabled: boolean;
  arePremiumGatesEnabled: boolean;
  areAdsEnabled: boolean;
}

export function resolveCommercializationConfig(input: CommercializationConfigInput = {}): CommercializationConfig {
  const billingMode = input.billingMode ?? "DISABLED";
  const isBillingEnabled = billingMode !== "DISABLED";
  const isCommercializationEnabled = input.enableCommercialFeatures === true;

  return {
    billingMode,
    isBillingEnabled,
    isCommercializationEnabled,
    arePremiumGatesEnabled: isCommercializationEnabled && isBillingEnabled,
    areAdsEnabled: isCommercializationEnabled && input.showAds === true,
  };
}
