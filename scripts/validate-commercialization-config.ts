import assert from "node:assert/strict";

import { resolveCommercializationConfig } from "../src/shared/lib/commercialization-config";

const selfHostedDefault = resolveCommercializationConfig();
assert.equal(selfHostedDefault.billingMode, "DISABLED");
assert.equal(selfHostedDefault.isCommercializationEnabled, false);
assert.equal(selfHostedDefault.arePremiumGatesEnabled, false);
assert.equal(selfHostedDefault.areAdsEnabled, false);

const adsWithoutCommercialOptIn = resolveCommercializationConfig({ showAds: true });
assert.equal(adsWithoutCommercialOptIn.areAdsEnabled, false);

const commercialWithoutBilling = resolveCommercializationConfig({
  billingMode: "DISABLED",
  enableCommercialFeatures: true,
});
assert.equal(commercialWithoutBilling.arePremiumGatesEnabled, false);

const commercialWithBilling = resolveCommercializationConfig({
  billingMode: "SUBSCRIPTION",
  enableCommercialFeatures: true,
});
assert.equal(commercialWithBilling.arePremiumGatesEnabled, true);
assert.equal(commercialWithBilling.areAdsEnabled, false);

const commercialWithAds = resolveCommercializationConfig({
  billingMode: "SUBSCRIPTION",
  enableCommercialFeatures: true,
  showAds: true,
});
assert.equal(commercialWithAds.arePremiumGatesEnabled, true);
assert.equal(commercialWithAds.areAdsEnabled, true);

console.log("commercialization config validation passed");
