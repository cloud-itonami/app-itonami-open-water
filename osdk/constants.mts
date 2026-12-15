export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-water" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-water-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openwaterdistribution" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenWater" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open Water Distribution Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for municipal water distribution infrastructure — from reservoirs through pipes to service points — covering leak reporting, water quality monitoring, and metering operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/open-water-distribution-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KisuiChui": "entityId",
  "Haishuikan": "entityId",
  "KyuusuiTen": "entityId",
  "RoumokuHoukoku": "entityId",
  "SuishitsuSample": "entityId",
  "KenshinRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "report-leak": {
    "objectType": "RoumokuHoukoku",
    "primaryKey": "entityId"
  },
  "resolve-leak": {
    "objectType": "RoumokuHoukoku",
    "primaryKey": "entityId"
  },
  "record-meter-reading": {
    "objectType": "KenshinRecord",
    "primaryKey": "entityId"
  },
  "collect-water-sample": {
    "objectType": "SuishitsuSample",
    "primaryKey": "entityId"
  },
  "commission-reservoir": {
    "objectType": "KisuiChui",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
