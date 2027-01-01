import "server-only";
import type { Block, BlogPost, PostCategory, PostSection } from "./types";
import { projectBlogPost } from "@/lib/confidentiality/projector";
import { getOriginalSlug, getPublicSlug } from "@/lib/confidentiality/registry";
import { brandedTitle, TITLE_MAX } from "@/lib/seo";
import { snippetLength } from "@/lib/snippet";

export type {
  Block,
  BlogPost,
  CalloutBlock,
  CodeBlock,
  FlowBlock,
  ImageBlock,
  ListBlock,
  PostCategory,
  PostContentType,
  PostSection,
  RelatedLink,
  SearchIntent,
  TableBlock,
} from "./types";

/*
 * One file per article, under ./articles. Add a new article by creating a
 * file there and importing it below; order here does not matter, because
 * every listing sorts by date.
 */
import { post as productionManagementSystem } from "./articles/what-is-a-production-management-system";
import { post as manualTrackingProblems } from "./articles/common-problems-manual-production-tracking";
import { post as adminPanels } from "./articles/how-admin-panels-help-manage-operational-data";
import { post as manualToDigital } from "./articles/from-manual-workflow-to-digital-workflow";
import { post as physicalProcess } from "./articles/why-developers-should-understand-the-physical-process";
import { post as maintenance } from "./articles/why-system-maintenance-matters-after-deployment";
import { post as figmaFirst } from "./articles/designing-a-website-in-figma-before-development";
import { post as figmaToProduction } from "./articles/from-figma-design-to-production-website";
import { post as figmaComponents } from "./articles/translating-figma-components-into-reusable-code";
import { post as responsiveDesign } from "./articles/designing-for-desktop-and-mobile-before-development";
import { post as itSystemsRole } from "./articles/what-an-it-systems-role-actually-involves";
import { post as repetitiveWork } from "./articles/replacing-repetitive-manual-work-with-software";
import { post as internalUx } from "./articles/why-internal-software-needs-good-ux";
import { post as reporting } from "./articles/reporting-from-operational-data";
import { post as prototypeRebuild } from "./articles/rebuilding-a-design-prototype-as-a-production-website";
import { post as staticVerification } from "./articles/verifying-a-static-site-you-built-by-hand";
import { post as imagePayload } from "./articles/cutting-a-page-image-payload-from-12mb-to-under-3mb";
import { post as llmGroundedness } from "./articles/making-an-llm-admit-the-paper-does-not-say";
import { post as providerFallback } from "./articles/when-not-to-fall-back-to-another-ai-provider";
import { post as rlsInert } from "./articles/every-policy-was-correct-and-every-policy-was-inert";
import { post as githubHeatmap } from "./articles/live-github-contribution-heatmap-in-nextjs";
import { post as cvGrant } from "./articles/gating-a-cv-download-behind-a-server-signed-grant";
import { post as storageBackends } from "./articles/one-storage-interface-three-backends";
import { post as stagedCsv } from "./articles/staged-csv-import-for-operational-data";
import { post as businessDay } from "./articles/the-business-day-is-not-the-server-day";
import { post as webBluetooth } from "./articles/printing-labels-from-the-browser-over-web-bluetooth";
import { post as visionObserves } from "./articles/a-vision-model-that-only-observes";
import { post as cyberjayaEnvironment } from "./articles/building-software-in-cyberjaya-the-development-environment";
import { post as addingLabelPrintingToANextjsAppThroughARelayPagePost } from "./articles/adding-label-printing-to-a-nextjs-app-through-a-relay-page";
import { post as analyticsRetentionRollupsWithPgCronPost } from "./articles/analytics-retention-rollups-with-pg-cron";
import { post as appGroupSwiftdataStoreWasNeverTheOneInUsePost } from "./articles/app-group-swiftdata-store-was-never-the-one-in-use";
import { post as appendOnlyCloudBackupSupabaseStorageRlsPost } from "./articles/append-only-cloud-backup-supabase-storage-rls";
import { post as appleFoundationModelsStructuredReceiptExtractionPost } from "./articles/apple-foundation-models-structured-receipt-extraction";
import { post as auditLogWithBeforeSnapshotsForDestructiveActionsPost } from "./articles/audit-log-with-before-snapshots-for-destructive-actions";
import { post as barcodeScannerWebAppScanPasteAndBeepPost } from "./articles/barcode-scanner-web-app-scan-paste-and-beep";
import { post as benchmarkRegressionGateMediansNoiseFloorPost } from "./articles/benchmark-regression-gate-medians-noise-floor";
import { post as benchmarkingOllamaVisionModelsTheCachedImageTrapPost } from "./articles/benchmarking-ollama-vision-models-the-cached-image-trap";
import { post as blankIsNotZeroProductionReportInputsPost } from "./articles/blank-is-not-zero-production-report-inputs";
import { post as cachingLlmResultsByContentHashWithoutLeakingUploadersPost } from "./articles/caching-llm-results-by-content-hash-without-leaking-uploaders";
import { post as callingPostgrestFromPythonWhatMocksMissPost } from "./articles/calling-postgrest-from-python-what-mocks-miss";
import { post as canonicalUrlsApexWww308SitemapRedirectsNextjsPost } from "./articles/canonical-urls-apex-www-308-sitemap-redirects-nextjs";
import { post as cappingImageSizeForAVisionModelInsideA60SecondLimitPost } from "./articles/capping-image-size-for-a-vision-model-inside-a-60-second-limit";
import { post as choosingAnEmbeddingModelUnderPgvectors2000DimensionLimitPost } from "./articles/choosing-an-embedding-model-under-pgvectors-2000-dimension-limit";
import { post as chromeBackgroundTabTimerThrottlingWebWorkerPost } from "./articles/chrome-background-tab-timer-throttling-web-worker";
import { post as comparisonBaselinesForAnOperationsDashboardPost } from "./articles/comparison-baselines-for-an-operations-dashboard";
import { post as contactFormSpamProtectionWithoutCaptchaPost } from "./articles/contact-form-spam-protection-without-captcha";
import { post as continuousLabelPrintingPageCounterAndUncertainJobsPost } from "./articles/continuous-label-printing-page-counter-and-uncertain-jobs";
import { post as contributingFixesToAWebAppYouDidNotBuildPost } from "./articles/contributing-fixes-to-a-web-app-you-did-not-build";
import { post as cookielessFirstPartyAnalyticsWithADailySaltedIpHashPost } from "./articles/cookieless-first-party-analytics-with-a-daily-salted-ip-hash";
import { post as countingSharedPackagingConsumptionAcrossDaysPost } from "./articles/counting-shared-packaging-consumption-across-days";
import { post as crossAppPrintingBroadcastchannelWebLocksPost } from "./articles/cross-app-printing-broadcastchannel-web-locks";
import { post as csvFormulaInjectionInExportsPost } from "./articles/csv-formula-injection-in-exports";
import { post as dataPreservationCheckBeforeProductionReleasePost } from "./articles/data-preservation-check-before-production-release";
import { post as deliveryModuleScanBoxesNeverTypeSerialsPost } from "./articles/delivery-module-scan-boxes-never-type-serials";
import { post as dependentDropDownListsExcelIndirectNamedRangesPost } from "./articles/dependent-drop-down-lists-excel-indirect-named-ranges";
import { post as derivedConfigurationHealthChecksPost } from "./articles/derived-configuration-health-checks";
import { post as derivedInventoryFromALedgerNotAStoredBalancePost } from "./articles/derived-inventory-from-a-ledger-not-a-stored-balance";
import { post as deterministicRuleEngineForVagueAcceptanceCriteriaPost } from "./articles/deterministic-rule-engine-for-vague-acceptance-criteria";
import { post as documentingAnExcelTrackerForNonTechnicalUsersPost } from "./articles/documenting-an-excel-tracker-for-non-technical-users";
import { post as enforcingArchitectureBoundariesWithATestInNextjsPost } from "./articles/enforcing-architecture-boundaries-with-a-test-in-nextjs";
import { post as evaluatingAVisionModelWithOnlyThirteenExamplesPost } from "./articles/evaluating-a-vision-model-with-only-thirteen-examples";
import { post as evaluatingAnLlmAppWhenYourOwnSystemHidesTheResultPost } from "./articles/evaluating-an-llm-app-when-your-own-system-hides-the-result";
import { post as exposingLocalOllamaToVercelThroughATokenGatewayPost } from "./articles/exposing-local-ollama-to-vercel-through-a-token-gateway";
import { post as express5PgliteApiJwtSecurityTestsPost } from "./articles/express-5-pglite-api-jwt-security-tests";
import { post as extractingTextFromAcademicPdfsWithPypdfPost } from "./articles/extracting-text-from-academic-pdfs-with-pypdf";
import { post as fastapiAndNextjsAsTwoServicesOnOneVercelOriginPost } from "./articles/fastapi-and-nextjs-as-two-services-on-one-vercel-origin";
import { post as fillAWordTemplateInNodejsWithJszipPost } from "./articles/fill-a-word-template-in-nodejs-with-jszip";
import { post as fourKindsOfUnclearDecisionStatesForAnAiCheckPost } from "./articles/four-kinds-of-unclear-decision-states-for-an-ai-check";
import { post as freeTierTokenLimitSmallerThanOneRequestPost } from "./articles/free-tier-token-limit-smaller-than-one-request";
import { post as freezingLabelTemplatesWithRasterHashTestsPost } from "./articles/freezing-label-templates-with-raster-hash-tests";
import { post as gaplessMonthlyRequestNumbersInPostgresPost } from "./articles/gapless-monthly-request-numbers-in-postgres";
import { post as generatingAnXcodeProjectFileFromAScriptPost } from "./articles/generating-an-xcode-project-file-from-a-script";
import { post as generatingInventorySkusInExcelWithLetAndTextjoinPost } from "./articles/generating-inventory-skus-in-excel-with-let-and-textjoin";
import { post as googleOidcPkceDeviceProvisioningRevocableTokensPost } from "./articles/google-oidc-pkce-device-provisioning-revocable-tokens";
import { post as hardeningAPublicPhotoUploadExifMagicBytesAndReEncodingPost } from "./articles/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding";
import { post as hmacSignedSessionCookiesWithoutALibraryPost } from "./articles/hmac-signed-session-cookies-without-a-library";
import { post as ignoringAdvertPricesWhenReadingPaymentScreenshotsPost } from "./articles/ignoring-advert-prices-when-reading-payment-screenshots";
import { post as immutableReferenceDataPostgresTriggersAndHashPinningPost } from "./articles/immutable-reference-data-postgres-triggers-and-hash-pinning";
import { post as implementedAvailableNotConnectedStatusHonestyPost } from "./articles/implemented-available-not-connected-status-honesty";
import { post as inAppTestRunnerAndXcuitestForAnIosAppPost } from "./articles/in-app-test-runner-and-xcuitest-for-an-ios-app";
import { post as instrumentingAWebBluetoothPrintPipelinePost } from "./articles/instrumenting-a-web-bluetooth-print-pipeline";
import { post as iosShareExtensionOcrSharedSwiftdataStorePost } from "./articles/ios-share-extension-ocr-shared-swiftdata-store";
import { post as keepingContactDetailsOffAPublicLinkPagePost } from "./articles/keeping-contact-details-off-a-public-link-page";
import { post as literatureReviewAcrossPapersFromStoredAnalysesPost } from "./articles/literature-review-across-papers-from-stored-analyses";
import { post as llmRateLimitsAndSdkHiddenRetriesPost } from "./articles/llm-rate-limits-and-sdk-hidden-retries";
import { post as localFirstSyncConflictPolicyOfflinePwaPost } from "./articles/local-first-sync-conflict-policy-offline-pwa";
import { post as loggingApplePayPurchasesWithAppIntentsWalletAutomationPost } from "./articles/logging-apple-pay-purchases-with-app-intents-wallet-automation";
import { post as loggingStatusChangesInExcelWithVbaToMeasureStageTimePost } from "./articles/logging-status-changes-in-excel-with-vba-to-measure-stage-time";
import { post as logoutStillWorkedFor30SecondsTokenCacheServerlessPost } from "./articles/logout-still-worked-for-30-seconds-token-cache-serverless";
import { post as makingAnInvalidConfigStateUnrepresentableInPostgresPost } from "./articles/making-an-invalid-config-state-unrepresentable-in-postgres";
import { post as malaysianPaymentScreenshotParserFalsePositivesPost } from "./articles/malaysian-payment-screenshot-parser-false-positives";
import { post as mappingAnExcelTrackerToADatabaseSchemaPost } from "./articles/mapping-an-excel-tracker-to-a-database-schema";
import { post as measuredVsEstimatedFuelEconomyFullTankMethodPost } from "./articles/measured-vs-estimated-fuel-economy-full-tank-method";
import { post as modellingARefurbishmentPipelineInExcelPost } from "./articles/modelling-a-refurbishment-pipeline-in-excel";
import { post as modellingSpendingCashFlowAndWhoOwesWhomPost } from "./articles/modelling-spending-cash-flow-and-who-owes-whom";
import { post as neverCreateIndexesFromApplicationStartupPost } from "./articles/never-create-indexes-from-application-startup";
import { post as nextjs16ProxyTsSupabaseSessionRefreshPost } from "./articles/nextjs-16-proxy-ts-supabase-session-refresh";
import { post as nextjsErrorBoundaryAutoRetryJitterPost } from "./articles/nextjs-error-boundary-auto-retry-jitter";
import { post as nextjsOpengraphMetadataReplacesNotMergesPost } from "./articles/nextjs-opengraph-metadata-replaces-not-merges";
import { post as niimbotB1ProBleProtocolPrintSequencePost } from "./articles/niimbot-b1-pro-ble-protocol-print-sequence";
import { post as nodeSpawnOnWindowsProgramFilesPathAndStalePathPost } from "./articles/node-spawn-on-windows-program-files-path-and-stale-path";
import { post as odometerOcrTesseractSharpPreprocessingPlausibilityPost } from "./articles/odometer-ocr-tesseract-sharp-preprocessing-plausibility";
import { post as offlineSyncDeletesTombstonesLastWriteWinsPost } from "./articles/offline-sync-deletes-tombstones-last-write-wins";
import { post as oneJsonLdGraphPersonReferencedByIdPost } from "./articles/one-json-ld-graph-person-referenced-by-id";
import { post as onePostgresFunctionForAWholeAnalyticsDashboardPost } from "./articles/one-postgres-function-for-a-whole-analytics-dashboard";
import { post as onePureFunctionForPreviewAndCommitPost } from "./articles/one-pure-function-for-preview-and-commit";
import { post as onePydanticSchemaTwoLlmVendorsStructuredOutputPost } from "./articles/one-pydantic-schema-two-llm-vendors-structured-output";
import { post as optimisticConcurrencyPostgresUpsertRevision409Post } from "./articles/optimistic-concurrency-postgres-upsert-revision-409";
import { post as paymentChannelVsFundingAccountApplePayReconciliationPost } from "./articles/payment-channel-vs-funding-account-apple-pay-reconciliation";
import { post as photoQualityGateBlurGlareExposureBeforeAVisionModelPost } from "./articles/photo-quality-gate-blur-glare-exposure-before-a-vision-model";
import { post as planningAUniversityProjectLikeAProductionSystemPost } from "./articles/planning-a-university-project-like-a-production-system";
import { post as portingAStaticPageToNextjsWithoutVisualDriftPost } from "./articles/porting-a-static-page-to-nextjs-without-visual-drift";
import { post as postgresBulkInsertBindParameterLimitUnnestPost } from "./articles/postgres-bulk-insert-bind-parameter-limit-unnest";
import { post as postgresJsJsonbDoubleEncodingSqlJsonPost } from "./articles/postgres-js-jsonb-double-encoding-sql-json";
import { post as postgresJsTimestamptzMicrosecondsLostInBindingPost } from "./articles/postgres-js-timestamptz-microseconds-lost-in-binding";
import { post as productionWriteLockReadOnlyModeNextjsMiddlewarePost } from "./articles/production-write-lock-read-only-mode-nextjs-middleware";
import { post as promiseRaceTimeoutLeaksPostgresConnectionsPost } from "./articles/promise-race-timeout-leaks-postgres-connections";
import { post as qualificationGateComputingWhatAModelIsAllowedToDecidePost } from "./articles/qualification-gate-computing-what-a-model-is-allowed-to-decide";
import { post as rateLimitingAPublicEndpointOnServerlessHmacOfIpPost } from "./articles/rate-limiting-a-public-endpoint-on-serverless-hmac-of-ip";
import { post as remediatingACodeAuditWithP0FindingsPost } from "./articles/remediating-a-code-audit-with-p0-findings";
import { post as removingDefaultValuesThatLookLikeDataPost } from "./articles/removing-default-values-that-look-like-data";
import { post as renderingLabelsForA576DotThermalPrintheadPost } from "./articles/rendering-labels-for-a-576-dot-thermal-printhead";
import { post as rtlArabicDashboardInNextjsWithTypedI18nPost } from "./articles/rtl-arabic-dashboard-in-nextjs-with-typed-i18n";
import { post as runningQwen25Vl7bOnIntelIrisXeWithOllamaVulkanPost } from "./articles/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan";
import { post as schemaSetupOnColdStartWithoutARacePost } from "./articles/schema-setup-on-cold-start-without-a-race";
import { post as schemaSkewDegradeOneMigrationAtATimePost } from "./articles/schema-skew-degrade-one-migration-at-a-time";
import { post as securityHeadersForAWebBluetoothPwaPost } from "./articles/security-headers-for-a-web-bluetooth-pwa";
import { post as securityHeadersNextjsAndWhyCspWaitedPost } from "./articles/security-headers-nextjs-and-why-csp-waited";
import { post as selfHostingNodePostgresqlNginxSystemdUbuntuPost } from "./articles/self-hosting-node-postgresql-nginx-systemd-ubuntu";
import { post as senderVsRecipientBankInMalaysianTransferReceiptsPost } from "./articles/sender-vs-recipient-bank-in-malaysian-transfer-receipts";
import { post as serialNumberModelDetectionByPrefixRulesPost } from "./articles/serial-number-model-detection-by-prefix-rules";
import { post as shadowTestingAReplacementModelWithNextjsAfterPost } from "./articles/shadow-testing-a-replacement-model-with-nextjs-after";
import { post as sharingOneSupabaseProjectBetweenTwoAppsPost } from "./articles/sharing-one-supabase-project-between-two-apps";
import { post as sortingVisionTextObservationsIntoRowsPost } from "./articles/sorting-vision-text-observations-into-rows";
import { post as splittingABillInIntegerSenLargestRemainderPost } from "./articles/splitting-a-bill-in-integer-sen-largest-remainder";
import { post as staleResponsesOverwriteNewerFilterResultsReactPost } from "./articles/stale-responses-overwrite-newer-filter-results-react";
import { post as stockRequestWorkflowWithAStateMachineAndEventLogPost } from "./articles/stock-request-workflow-with-a-state-machine-and-event-log";
import { post as stopVercelPreviewDeploymentsUsingProductionDatabasePost } from "./articles/stop-vercel-preview-deployments-using-production-database";
import { post as storingUploadedPhotosInPostgresByteaAdminOnlyPost } from "./articles/storing-uploaded-photos-in-postgres-bytea-admin-only";
import { post as structuredDataForALocalRecyclingBusinessPost } from "./articles/structured-data-for-a-local-recycling-business";
import { post as supabaseFreePlanBackupJsonExportRestorePost } from "./articles/supabase-free-plan-backup-json-export-restore";
import { post as supabaseGoogleSignInIosPkceWithoutGoogleSdkPost } from "./articles/supabase-google-sign-in-ios-pkce-without-google-sdk";
import { post as supabaseGoogleSignInRedirectsToLocalhostWithTokenPost } from "./articles/supabase-google-sign-in-redirects-to-localhost-with-token";
import { post as supabaseSessionPoolerEmaxconnsessionPostmortemPost } from "./articles/supabase-session-pooler-emaxconnsession-postmortem";
import { post as swiftdataVersionedSchemaMigrationWithoutLosingDataPost } from "./articles/swiftdata-versioned-schema-migration-without-losing-data";
import { post as testingAnLlmAppWithoutCallingPaidApisPost } from "./articles/testing-an-llm-app-without-calling-paid-apis";
import { post as testingEveryNextjsApiRouteRefusesWithoutSessionPost } from "./articles/testing-every-nextjs-api-route-refuses-without-session";
import { post as testingPostgresInVitestWithPgliteAndPostgresJsPost } from "./articles/testing-postgres-in-vitest-with-pglite-and-postgres-js";
import { post as testingPwaOfflineBootHeadlessChromeDevtoolsProtocolPost } from "./articles/testing-pwa-offline-boot-headless-chrome-devtools-protocol";
import { post as testingWithoutPaidApisOrHardwareAndWhereFakesLiePost } from "./articles/testing-without-paid-apis-or-hardware-and-where-fakes-lie";
import { post as themeSpecificLogosWithoutAFlashPost } from "./articles/theme-specific-logos-without-a-flash";
import { post as twoWaysToUseSupabaseRowLevelSecurityPost } from "./articles/two-ways-to-use-supabase-row-level-security";
import { post as vbaMapColumnsByHeaderNameNotColumnNumberPost } from "./articles/vba-map-columns-by-header-name-not-column-number";
import { post as vercelOrASelfHostedUbuntuServerChoosingPerAppPost } from "./articles/vercel-or-a-self-hosted-ubuntu-server-choosing-per-app";
import { post as versioningAnOperationalSpreadsheetLikeSoftwarePost } from "./articles/versioning-an-operational-spreadsheet-like-software";
import { post as whatADedicatedInferenceServerWillAndWontFixPost } from "./articles/what-a-dedicated-inference-server-will-and-wont-fix";
import { post as whenProductionBreaksAndNothingChangedPausedFreeTierDatabasePost } from "./articles/when-production-breaks-and-nothing-changed-paused-free-tier-database";
import { post as wholeDocumentContextInsteadOfRagForPaperAnalysisPost } from "./articles/whole-document-context-instead-of-rag-for-paper-analysis";
import { post as workboxConflictingPrecacheEntriesEmptyCachePost } from "./articles/workbox-conflicting-precache-entries-empty-cache";
import { post as writingAPageAiAnswerEnginesCanQuotePost } from "./articles/writing-a-page-ai-answer-engines-can-quote";
import { post as wrongSupabaseKeyReturns200AndZeroRowsPost } from "./articles/wrong-supabase-key-returns-200-and-zero-rows";
import { post as supabaseConnectionPoolExhaustionPost } from "./articles/supabase-connection-pool-exhaustion-supavisor-production";
import { post as swiftdataLocalFirstOutboxSyncEnginePost } from "./articles/swiftdata-local-first-outbox-sync-engine";
import { post as hardwareIdentityVsGeneratedStockPrefixesPost } from "./articles/hardware-identity-vs-generated-stock-prefixes-refurbishment";
import { post as excludingDamagedMonitorStripPost } from "./articles/excluding-damaged-monitor-strip-windows-appbar-api";
import { post as lanSerialNumberExtractionAcrossRouterVendorsPost } from "./articles/lan-serial-number-extraction-across-router-vendors";
import { post as offlineReceiptOcrOnAndroidWithMlKitPost } from "./articles/offline-receipt-ocr-on-android-with-ml-kit";
import { post as sendingLabelsBetweenBrowserTabsPost } from "./articles/sending-labels-between-browser-tabs-broadcastchannel-coop-window-opener";
import { post as refusingRuntimeDdlOnProductionPost } from "./articles/refusing-runtime-ddl-on-production-schema-stamps-and-a-gate";
import { post as productionBuildChecksSchemaPost } from "./articles/a-production-build-that-checks-the-schema-instead-of-migrating-it";
import { post as oneLiveRecordPerRouterPerSessionPost } from "./articles/one-live-record-per-router-per-session-partial-unique-index";
import { post as sortingOnTheColumnTheIndexServesPost } from "./articles/sorting-on-the-column-the-index-serves-250000-routers";
import { post as googleSignInServerSidePkcePost } from "./articles/google-sign-in-server-side-pkce-per-service-grants-read-every-request";
import { post as installingDriversFromOfficialSourcesOnlyPost } from "./articles/installing-drivers-from-official-sources-only-allow-lists-hashes-authenticode";
import { post as oneClientImportShippedEveryProjectPost } from "./articles/one-client-import-shipped-every-project-to-the-browser";
import { post as redactingConfidentialTextFromScreenshotsPost } from "./articles/redacting-confidential-text-from-screenshots-with-ocr";
import { post as replacingDashboardPollingWithSsePost } from "./articles/replacing-dashboard-polling-with-server-sent-events";
import { post as testingAPortfolioLikeAProductionAppPost } from "./articles/testing-a-portfolio-like-a-production-application";
import { post as statusEnginePost } from "./articles/monitoring-status-engine-no-data-is-not-healthy";
import { post as untranslatedNoindexPost } from "./articles/one-untranslated-entry-made-three-homepages-noindex";
import { post as listingPageTo20msPost } from "./articles/a-listing-page-from-2-5-seconds-to-20-ms-without-a-cache-layer";
import { post as postgresJsPipeliningHangPost } from "./articles/postgres-js-pipelining-supabase-transaction-pooler-hang";
import { post as countingWorkOncePost } from "./articles/counting-work-once-quantity-hand-over-and-per-serial-receipts";
import { post as resumableChunkedUploadsPost } from "./articles/resumable-chunked-uploads-offset-check-compare-and-set";
import { post as seekableTranscodingPost } from "./articles/seekable-on-demand-video-transcoding-fixed-segment-grid";
import { post as liquidThemePreviewPost } from "./articles/previewing-a-hosted-storefront-liquid-theme-locally-with-liquidjs";

/**
 * Every article, including those scheduled for a later publication date.
 * Nothing outside this module should list these directly: use
 * `publishedPosts()`, which is what every page, feed and sitemap reads.
 */
export const allPosts: BlogPost[] = [
  productionManagementSystem,
  manualTrackingProblems,
  adminPanels,
  manualToDigital,
  physicalProcess,
  maintenance,
  figmaFirst,
  figmaToProduction,
  figmaComponents,
  responsiveDesign,
  itSystemsRole,
  repetitiveWork,
  internalUx,
  reporting,
  prototypeRebuild,
  staticVerification,
  imagePayload,
  llmGroundedness,
  providerFallback,
  rlsInert,
  githubHeatmap,
  cvGrant,
  storageBackends,
  stagedCsv,
  businessDay,
  webBluetooth,
  visionObserves,
  cyberjayaEnvironment,
  addingLabelPrintingToANextjsAppThroughARelayPagePost,
  analyticsRetentionRollupsWithPgCronPost,
  appGroupSwiftdataStoreWasNeverTheOneInUsePost,
  appendOnlyCloudBackupSupabaseStorageRlsPost,
  appleFoundationModelsStructuredReceiptExtractionPost,
  auditLogWithBeforeSnapshotsForDestructiveActionsPost,
  barcodeScannerWebAppScanPasteAndBeepPost,
  benchmarkRegressionGateMediansNoiseFloorPost,
  benchmarkingOllamaVisionModelsTheCachedImageTrapPost,
  blankIsNotZeroProductionReportInputsPost,
  cachingLlmResultsByContentHashWithoutLeakingUploadersPost,
  callingPostgrestFromPythonWhatMocksMissPost,
  canonicalUrlsApexWww308SitemapRedirectsNextjsPost,
  cappingImageSizeForAVisionModelInsideA60SecondLimitPost,
  choosingAnEmbeddingModelUnderPgvectors2000DimensionLimitPost,
  chromeBackgroundTabTimerThrottlingWebWorkerPost,
  comparisonBaselinesForAnOperationsDashboardPost,
  contactFormSpamProtectionWithoutCaptchaPost,
  continuousLabelPrintingPageCounterAndUncertainJobsPost,
  contributingFixesToAWebAppYouDidNotBuildPost,
  cookielessFirstPartyAnalyticsWithADailySaltedIpHashPost,
  countingSharedPackagingConsumptionAcrossDaysPost,
  crossAppPrintingBroadcastchannelWebLocksPost,
  csvFormulaInjectionInExportsPost,
  dataPreservationCheckBeforeProductionReleasePost,
  deliveryModuleScanBoxesNeverTypeSerialsPost,
  dependentDropDownListsExcelIndirectNamedRangesPost,
  derivedConfigurationHealthChecksPost,
  derivedInventoryFromALedgerNotAStoredBalancePost,
  deterministicRuleEngineForVagueAcceptanceCriteriaPost,
  documentingAnExcelTrackerForNonTechnicalUsersPost,
  enforcingArchitectureBoundariesWithATestInNextjsPost,
  evaluatingAVisionModelWithOnlyThirteenExamplesPost,
  evaluatingAnLlmAppWhenYourOwnSystemHidesTheResultPost,
  exposingLocalOllamaToVercelThroughATokenGatewayPost,
  express5PgliteApiJwtSecurityTestsPost,
  extractingTextFromAcademicPdfsWithPypdfPost,
  fastapiAndNextjsAsTwoServicesOnOneVercelOriginPost,
  fillAWordTemplateInNodejsWithJszipPost,
  fourKindsOfUnclearDecisionStatesForAnAiCheckPost,
  freeTierTokenLimitSmallerThanOneRequestPost,
  freezingLabelTemplatesWithRasterHashTestsPost,
  gaplessMonthlyRequestNumbersInPostgresPost,
  generatingAnXcodeProjectFileFromAScriptPost,
  generatingInventorySkusInExcelWithLetAndTextjoinPost,
  googleOidcPkceDeviceProvisioningRevocableTokensPost,
  hardeningAPublicPhotoUploadExifMagicBytesAndReEncodingPost,
  hmacSignedSessionCookiesWithoutALibraryPost,
  ignoringAdvertPricesWhenReadingPaymentScreenshotsPost,
  immutableReferenceDataPostgresTriggersAndHashPinningPost,
  implementedAvailableNotConnectedStatusHonestyPost,
  inAppTestRunnerAndXcuitestForAnIosAppPost,
  instrumentingAWebBluetoothPrintPipelinePost,
  iosShareExtensionOcrSharedSwiftdataStorePost,
  keepingContactDetailsOffAPublicLinkPagePost,
  literatureReviewAcrossPapersFromStoredAnalysesPost,
  llmRateLimitsAndSdkHiddenRetriesPost,
  localFirstSyncConflictPolicyOfflinePwaPost,
  loggingApplePayPurchasesWithAppIntentsWalletAutomationPost,
  loggingStatusChangesInExcelWithVbaToMeasureStageTimePost,
  logoutStillWorkedFor30SecondsTokenCacheServerlessPost,
  makingAnInvalidConfigStateUnrepresentableInPostgresPost,
  malaysianPaymentScreenshotParserFalsePositivesPost,
  mappingAnExcelTrackerToADatabaseSchemaPost,
  measuredVsEstimatedFuelEconomyFullTankMethodPost,
  modellingARefurbishmentPipelineInExcelPost,
  modellingSpendingCashFlowAndWhoOwesWhomPost,
  neverCreateIndexesFromApplicationStartupPost,
  nextjs16ProxyTsSupabaseSessionRefreshPost,
  nextjsErrorBoundaryAutoRetryJitterPost,
  nextjsOpengraphMetadataReplacesNotMergesPost,
  niimbotB1ProBleProtocolPrintSequencePost,
  nodeSpawnOnWindowsProgramFilesPathAndStalePathPost,
  odometerOcrTesseractSharpPreprocessingPlausibilityPost,
  offlineSyncDeletesTombstonesLastWriteWinsPost,
  oneJsonLdGraphPersonReferencedByIdPost,
  onePostgresFunctionForAWholeAnalyticsDashboardPost,
  onePureFunctionForPreviewAndCommitPost,
  onePydanticSchemaTwoLlmVendorsStructuredOutputPost,
  optimisticConcurrencyPostgresUpsertRevision409Post,
  paymentChannelVsFundingAccountApplePayReconciliationPost,
  photoQualityGateBlurGlareExposureBeforeAVisionModelPost,
  planningAUniversityProjectLikeAProductionSystemPost,
  portingAStaticPageToNextjsWithoutVisualDriftPost,
  postgresBulkInsertBindParameterLimitUnnestPost,
  postgresJsJsonbDoubleEncodingSqlJsonPost,
  postgresJsTimestamptzMicrosecondsLostInBindingPost,
  productionWriteLockReadOnlyModeNextjsMiddlewarePost,
  promiseRaceTimeoutLeaksPostgresConnectionsPost,
  qualificationGateComputingWhatAModelIsAllowedToDecidePost,
  rateLimitingAPublicEndpointOnServerlessHmacOfIpPost,
  remediatingACodeAuditWithP0FindingsPost,
  removingDefaultValuesThatLookLikeDataPost,
  renderingLabelsForA576DotThermalPrintheadPost,
  rtlArabicDashboardInNextjsWithTypedI18nPost,
  runningQwen25Vl7bOnIntelIrisXeWithOllamaVulkanPost,
  schemaSetupOnColdStartWithoutARacePost,
  schemaSkewDegradeOneMigrationAtATimePost,
  securityHeadersForAWebBluetoothPwaPost,
  securityHeadersNextjsAndWhyCspWaitedPost,
  selfHostingNodePostgresqlNginxSystemdUbuntuPost,
  senderVsRecipientBankInMalaysianTransferReceiptsPost,
  serialNumberModelDetectionByPrefixRulesPost,
  shadowTestingAReplacementModelWithNextjsAfterPost,
  sharingOneSupabaseProjectBetweenTwoAppsPost,
  sortingVisionTextObservationsIntoRowsPost,
  splittingABillInIntegerSenLargestRemainderPost,
  staleResponsesOverwriteNewerFilterResultsReactPost,
  stockRequestWorkflowWithAStateMachineAndEventLogPost,
  stopVercelPreviewDeploymentsUsingProductionDatabasePost,
  storingUploadedPhotosInPostgresByteaAdminOnlyPost,
  structuredDataForALocalRecyclingBusinessPost,
  supabaseFreePlanBackupJsonExportRestorePost,
  supabaseGoogleSignInIosPkceWithoutGoogleSdkPost,
  supabaseGoogleSignInRedirectsToLocalhostWithTokenPost,
  supabaseSessionPoolerEmaxconnsessionPostmortemPost,
  swiftdataVersionedSchemaMigrationWithoutLosingDataPost,
  testingAnLlmAppWithoutCallingPaidApisPost,
  testingEveryNextjsApiRouteRefusesWithoutSessionPost,
  testingPostgresInVitestWithPgliteAndPostgresJsPost,
  testingPwaOfflineBootHeadlessChromeDevtoolsProtocolPost,
  testingWithoutPaidApisOrHardwareAndWhereFakesLiePost,
  themeSpecificLogosWithoutAFlashPost,
  twoWaysToUseSupabaseRowLevelSecurityPost,
  vbaMapColumnsByHeaderNameNotColumnNumberPost,
  vercelOrASelfHostedUbuntuServerChoosingPerAppPost,
  versioningAnOperationalSpreadsheetLikeSoftwarePost,
  whatADedicatedInferenceServerWillAndWontFixPost,
  whenProductionBreaksAndNothingChangedPausedFreeTierDatabasePost,
  wholeDocumentContextInsteadOfRagForPaperAnalysisPost,
  workboxConflictingPrecacheEntriesEmptyCachePost,
  writingAPageAiAnswerEnginesCanQuotePost,
  wrongSupabaseKeyReturns200AndZeroRowsPost,
  supabaseConnectionPoolExhaustionPost,
  swiftdataLocalFirstOutboxSyncEnginePost,
  hardwareIdentityVsGeneratedStockPrefixesPost,
  excludingDamagedMonitorStripPost,
  lanSerialNumberExtractionAcrossRouterVendorsPost,
  offlineReceiptOcrOnAndroidWithMlKitPost,
  sendingLabelsBetweenBrowserTabsPost,
  refusingRuntimeDdlOnProductionPost,
  productionBuildChecksSchemaPost,
  oneLiveRecordPerRouterPerSessionPost,
  sortingOnTheColumnTheIndexServesPost,
  googleSignInServerSidePkcePost,
  installingDriversFromOfficialSourcesOnlyPost,
  oneClientImportShippedEveryProjectPost,
  redactingConfidentialTextFromScreenshotsPost,
  replacingDashboardPollingWithSsePost,
  statusEnginePost,
  untranslatedNoindexPost,
  testingAPortfolioLikeAProductionAppPost,
  listingPageTo20msPost,
  postgresJsPipeliningHangPost,
  countingWorkOncePost,
  resumableChunkedUploadsPost,
  seekableTranscodingPost,
  liquidThemePreviewPost,
];

export const categories: PostCategory[] = [
  "Building Real Systems",
  "Full-Stack Development",
  "AI & Automation",
  "UI/UX & Product",
  "Developer Journey",
  "Malaysia & Cyberjaya",
];

/* ------------------------------------------------------------------------ */
/* Lookups                                                                   */
/* ------------------------------------------------------------------------ */

/** Today's date in Malaysia, where the site publishes, as YYYY-MM-DD. */
export function todayInMalaysia(now: number = Date.now()): string {
  return new Date(now + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * Articles whose publication date has arrived.
 *
 * An article's `date` is when it is published here, never back-dated, so a
 * batch written together is released on an editorial schedule instead: an
 * article dated in the future stays out of every listing, route, feed and
 * sitemap until that day. Evaluated per call rather than once at import, so a
 * long-lived server notices the day change; the blog routes revalidate hourly
 * to pick it up.
 */
export function publishedPosts(isAuthorized = false): BlogPost[] {
  const today = todayInMalaysia();
  const cache = isAuthorized ? authorizedCache : publicCache;
  if (cache.day !== today) {
    const raw = allPosts.filter((p) => p.date <= today);
    cache.posts = isAuthorized ? raw : raw.map((p) => projectBlogPost(p, false));
    cache.sorted = [...cache.posts].sort((a, b) => (a.date < b.date ? 1 : -1));
    cache.day = today;
  }
  // A copy, so a caller that sorts or splices cannot corrupt the cache.
  return [...cache.posts];
}

/**
 * The published set only changes when the Malaysian date does, so the
 * projection (a regex pass over every article) runs once per day per server
 * instance instead of on every call.
 */
type PostCache = { day: string; posts: BlogPost[]; sorted: BlogPost[] };
const publicCache: PostCache = { day: "", posts: [], sorted: [] };
const authorizedCache: PostCache = { day: "", posts: [], sorted: [] };

export function getPost(slug: string, isAuthorized = false) {
  const post = allPosts.find((p) => p.slug === slug);
  if (!post) return undefined;
  return projectBlogPost(post, isAuthorized);
}

export function getPostsByCategory(category: PostCategory, isAuthorized = false) {
  return sortedPosts(isAuthorized).filter((p) => p.category === category);
}

/** Categories that actually have at least one post. */
export function usedCategories(): PostCategory[] {
  const published = publishedPosts();
  return categories.filter((c) => published.some((p) => p.category === c));
}

/**
 * Related reading for an article.
 *
 * Hand-picked `relatedPosts` come first, because a curated pair is always
 * better than a category match. Same-category posts fill any remaining slots,
 * which is what keeps this useful as the library grows past the point where
 * "same category" means anything on its own.
 *
 * Every hand-picked post is shown, up to `max`; `min` is only the number the
 * list is filled to. (It used to be cut at three, which silently dropped the
 * fourth and fifth curated links of most articles.)
 */
export const RELATED_POSTS_MAX = 5;

export function getRelatedPosts(post: BlogPost, min = 3, isAuthorized = false, max = RELATED_POSTS_MAX) {
  const picked = (post.relatedPosts ?? [])
    .map((slug) => getPost(slug, isAuthorized))
    .filter((p): p is BlogPost => Boolean(p) && p!.slug !== post.slug)
    .slice(0, max);

  const seen = new Set(picked.map((p) => p.slug));
  const sameCategory = sortedPosts(isAuthorized).filter(
    (p) => p.slug !== post.slug && p.category === post.category && !seen.has(p.slug)
  );

  return [...picked, ...sameCategory.slice(0, Math.max(0, min - picked.length))];
}

/**
 * Articles that draw on a given project.
 *
 * Reads the structured `relatedProjects` field, and falls back to the older
 * hand-written `related` links so no existing relationship is lost.
 */
/** Article counts for many projects in one pass over the published articles. */
export function getPostCountsByProject(projectSlugs: string[], isAuthorized = false): Record<string, number> {
  const posts = sortedPosts(isAuthorized);
  const counts: Record<string, number> = {};
  for (const slug of projectSlugs) {
    const keys = new Set([getOriginalSlug(slug), getPublicSlug(slug)]);
    const hrefs = new Set([...keys].map((k) => `/work/${k}`));
    counts[slug] = posts.filter(
      (p) => p.relatedProjects?.some((r) => keys.has(r)) || p.related?.some((link) => hrefs.has(link.href))
    ).length;
  }
  return counts;
}

export function getPostsForProject(projectSlug: string, isAuthorized = false) {
  const origSlug = getOriginalSlug(projectSlug);
  const pubSlug = getPublicSlug(projectSlug);
  return sortedPosts(isAuthorized).filter(
    (p) =>
      p.relatedProjects?.includes(origSlug) ||
      p.relatedProjects?.includes(pubSlug) ||
      p.related?.some((link) => link.href === `/work/${origSlug}` || link.href === `/work/${pubSlug}`)
  );
}

/** Newest first. */
export function sortedPosts(isAuthorized = false) {
  publishedPosts(isAuthorized); // refreshes the cache on a new day
  return [...(isAuthorized ? authorizedCache : publicCache).sorted];
}

/**
 * The blog index is paginated so its size stays flat as the library grows:
 * page 1 is `/blog`, later pages are `/blog/page/<n>`.
 */
export const BLOG_PAGE_SIZE = 40;

export function blogPageCount(): number {
  return Math.max(1, Math.ceil(sortedPosts().length / BLOG_PAGE_SIZE));
}

/** One page of the blog index, newest first; `undefined` for a page that does not exist. */
export function getBlogPage(page: number) {
  const total = blogPageCount();
  if (!Number.isInteger(page) || page < 1 || page > total) return undefined;
  const all = sortedPosts();
  return {
    posts: all.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE),
    page,
    totalPages: total,
    totalPosts: all.length,
  };
}

export function blogPageHref(page: number) {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}

/** Plain text from inline markdown: links keep their label, code loses its backticks. */
export function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}
const plain = plainText;

/** A cut description shorter than this says too little; cut at a word instead. */
export const META_DESCRIPTION_MIN = 100;
export const META_DESCRIPTION_MAX = 160;

/**
 * Splits text into sentences. A sentence ends at `.`, `!`, `?` or the Bengali `।` only when
 * whitespace or the end of the text follows, so the full stop inside
 * `Next.js`, `proxy.ts` or `2.5` is not a boundary. (It used to be: the old
 * pattern excluded every full stop from a sentence's body, so a description
 * containing `Next.js` lost everything up to the dot and resumed at "js".)
 */
export function splitSentences(text: string): string[] {
  return text.match(/[\s\S]+?[.!?।]+(?=\s|$)\s*/g) ?? [];
}

/**
 * The meta description: the article's own words, cut to fit a search result.
 * `seoDescription` wins; otherwise whole sentences of `description` up to 160
 * characters and the pixel width a result shows (lib/snippet.ts), falling back to a word boundary when whole sentences would
 * leave most of the snippet unused. The result is always a prefix of the
 * source text (plus an ellipsis when cut mid-sentence): nothing is dropped
 * from the middle. The full description stays on the page and in the
 * structured data.
 */
export function metaDescriptionFor(post: BlogPost, max = META_DESCRIPTION_MAX): string {
  const text = plain(post.seoDescription ?? post.description).trim();
  const end = snippetLength(text, max);
  if (end === text.length) return text;
  let out = "";
  for (const s of splitSentences(text)) {
    if ((out + s).trim().length > end) break;
    out += s;
  }
  if (out.trim().length >= META_DESCRIPTION_MIN) return out.trim();
  const cut = text.slice(0, end - 2);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

/**
 * Question-and-answer pairs that the article itself contains: sections whose
 * heading is a self-contained question and whose first block is a prose
 * answer. Used for FAQPage structured data only when there are at least two,
 * so the markup always mirrors visible content.
 */
export function faqFor(post: BlogPost): { question: string; answer: string }[] {
  const pairs = post.sections
    .filter((s) => /\?$/.test(s.heading.trim()) && s.heading.trim().length >= 25 && typeof s.body[0] === "string")
    .map((s) => ({ question: s.heading.trim(), answer: plain(s.body[0] as string) }))
    .filter((p) => p.answer.length >= 40);
  return pairs.length >= 2 ? pairs : [];
}

/**
 * The article's <title>: `seoTitle` (or the headline) with the short brand
 * where it fits. See `brandedTitle` in lib/seo.ts for the reasoning.
 */
export const ARTICLE_TITLE_MAX = TITLE_MAX;

export function articleTitleFor(post: BlogPost): string {
  return brandedTitle(post.seoTitle ?? post.title);
}

/** Falls back to `description` so every card and meta tag has copy. */
export function postExcerpt(post: BlogPost) {
  return post.excerpt ?? post.description;
}

/* ------------------------------------------------------------------------ */
/* Text                                                                      */
/* ------------------------------------------------------------------------ */

/** The readable text of one block, for word counts and feeds. */
export function blockText(block: string | Block): string {
  if (typeof block === "string") return block;
  switch (block.type) {
    case "list":
      return block.items.join(" ");
    case "code":
      return block.caption ?? "";
    case "callout":
      return block.text;
    case "flow":
      return block.steps.join(" ");
    case "image":
      return block.caption ?? block.alt;
    case "table":
      return [block.head.join(" "), ...block.rows.map((r) => r.join(" "))].join(" ");
  }
}

export function sectionsText(sections: PostSection[]): string {
  return sections
    .flatMap((s) => [s.heading, ...s.body.map(blockText)])
    .join(" ");
}

export function postWordCount(post: BlogPost): number {
  return sectionsText(post.sections).split(/\s+/).filter(Boolean).length;
}

/**
 * A date-only field as an ISO 8601 instant with the time zone the site
 * publishes in. Google asks for the zone on datePublished and dateModified;
 * without one, the crawler's own zone is assumed.
 */
export function publishedAt(date: string): string {
  return `${date}T00:00:00+08:00`;
}

/**
 * An id for a section heading, so a table of contents can link to it. Letters
 * of any script are kept: an id of only `a-z0-9` left a Bangla heading with
 * none. Vowel signs (\p{M}) are part of the word there.
 */
export function headingId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, "-")
    .replace(/^-|-$/g, "");
}
