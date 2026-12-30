export const fourthEdition = {
  name: 'Fourth Edition',
  version: '4.0.4',
  releaseDate: '2026-12-30',
  productSource: '67d5f6ad079ce58dabd39ded07097365b1fbcdc5',
  certificationClosure: '2a8e699cbd3528b61093363e28b18dcfc868b2ef',
  publicationRun:
    'https://github.com/strling-lang/strling/actions/runs/52781036263/attempts/2',
  verifiedRoutes: 16,
  verifiedObligations: 232,
  verificationRun:
    'https://github.com/strling-lang/strling/actions/runs/52798312094/attempts/1',
} as const;

export const productRepository = 'https://github.com/strling-lang/strling';
export const productTag = `v${fourthEdition.version}`;
export const productRelease = `${productRepository}/releases/tag/${productTag}`;
export const releasePolicy = `${productRepository}/blob/${fourthEdition.certificationClosure}/governance/release-policy.json`;
export const historicalSupportMatrix = `${productRepository}/blob/${fourthEdition.certificationClosure}/docs/support-matrix.md#distribution-routes`;
export const releaseStatusId = 'release-status';
export const releaseStatusPath = `/project/#${releaseStatusId}`;
export const releaseLabel = `STRling ${fourthEdition.version}`;
export const publicVerificationSummary = `Independent public verification completed ${fourthEdition.verifiedObligations} checks across the ${fourthEdition.verifiedRoutes} distribution routes authorized for initial publication.`;
export const releaseSummary = `${releaseLabel} is the stable ${fourthEdition.name} release, published on ${fourthEdition.releaseDate}. ${publicVerificationSummary} C++ is available as a direct build, with ConanCenter admission deferred.`;
