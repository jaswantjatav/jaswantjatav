/**
 * Optional analytics — enabled only when env vars are set.
 * Safe for static export; scripts load client-side when IDs exist.
 */

export const analyticsConfig = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
} as const;

export function isAnalyticsEnabled(): boolean {
  return Boolean(
    analyticsConfig.gaMeasurementId || analyticsConfig.clarityProjectId
  );
}
