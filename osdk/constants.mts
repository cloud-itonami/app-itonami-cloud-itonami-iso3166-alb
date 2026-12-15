export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-alb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.albmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Alb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Albania Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the public-sector market-entry and procurement-compliance lifecycle for an independent operator navigating Albanian government contracts under Law 162/2020." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/alb-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementNotice": "noticeId",
  "ComplianceObligation": "obligationId",
  "GovernorPhase": "phaseId",
  "StatuteProvision": "provisionId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "publish-procurement-notice": {
    "objectType": "ProcurementNotice",
    "primaryKey": "noticeId"
  },
  "advance-governor-phase": {
    "objectType": "GovernorPhase",
    "primaryKey": "phaseId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
