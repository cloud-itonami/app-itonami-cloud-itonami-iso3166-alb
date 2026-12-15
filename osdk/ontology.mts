import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-alb under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An incorporated business entity (cofog, ISCO, or ISIC fork) seeking to enter the Albanian public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalForm: str(),
    registrationDate: ts(),
    isForeignOwned: bool(),
    annualRevenueAlb: dbl(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementNotice = defineObject({
  apiName: "ProcurementNotice",
  displayName: "Procurement Notice",
  pluralDisplayName: "Procurement Notices",
  description: "A tender or procurement notice published in the Sistemi Elektronik i Prokurimit Publik (SEPP) under Law 162/2020.",
  primaryKeyPropertyApiName: "noticeId",
  titlePropertyApiName: "noticeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    noticeId: str(),
    cpvCode: str(),
    publicationDate: ts(),
    deadlineDate: ts(),
    estimatedValueAlb: dbl(),
    isUrgentProcedure: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific regulatory or statutory obligation the operator must satisfy to participate in a procurement procedure.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    legalBasis: str(),
    isMandatory: bool(),
    dueDate: ts(),
    penaltyDescription: str(),
    noticeId: str(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPhase = defineObject({
  apiName: "GovernorPhase",
  displayName: "Governor Phase",
  pluralDisplayName: "Governor Phases",
  description: "A phase in the Market-Entry Compliance Governor workflow tracking the operator's progression through registration and bidding.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A parsed provision from Albanian statute or regulation relevant to market-entry compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    lawNumber: str(),
    articleNumber: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record of a compliance action or governor decision for traceability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    recordedAt: ts(),
    actorId: str(),
    outcome: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorParticipatesInNotice = defineLink({
  apiName: "operatorParticipatesInNotice",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "participatingNotices",
      displayName: "participatingNotices",
      pluralDisplayName: "participatingNotices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementNotice,
    metadata: {
      apiName: "participatingOperators",
      displayName: "participatingOperators",
      pluralDisplayName: "participatingOperators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNoticeCarriesObligation = defineLink({
  apiName: "noticeCarriesObligation",
  one: {
    object: objProcurementNotice,
    metadata: {
      apiName: "carriedObligations",
      displayName: "carriedObligations",
      pluralDisplayName: "carriedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "carryingNotice",
      displayName: "carryingNotice",
      pluralDisplayName: "carryingNotice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "noticeId",
});

export const linkGovernorPhaseTracksOperator = defineLink({
  apiName: "governorPhaseTracksOperator",
  one: {
    object: objGovernorPhase,
    metadata: {
      apiName: "trackedOperators",
      displayName: "trackedOperators",
      pluralDisplayName: "trackedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "trackingPhases",
      displayName: "trackingPhases",
      pluralDisplayName: "trackingPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkStatuteProvisionGroundsObligation = defineLink({
  apiName: "statuteProvisionGroundsObligation",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "groundedObligations",
      displayName: "groundedObligations",
      pluralDisplayName: "groundedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "groundingProvision",
      displayName: "groundingProvision",
      pluralDisplayName: "groundingProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const linkAuditEntryRecordsGovernorPhase = defineLink({
  apiName: "auditEntryRecordsGovernorPhase",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedPhases",
      displayName: "recordedPhases",
      pluralDisplayName: "recordedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPhase,
    metadata: {
      apiName: "recordingEntries",
      displayName: "recordingEntries",
      pluralDisplayName: "recordingEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Registers a new market-entry operator entity in the ontology with initial business details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalForm: reqStr(),
    registrationDate: reqTs(),
    isForeignOwned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementNotice = defineCreateObjectAction({
  objectType: objProcurementNotice,
  apiName: "publish-procurement-notice",
  displayName: "Publish Procurement Notice",
  description: "Records a new procurement notice published in SEPP for tracking.",
  status: "active",
  parameterConfiguration: {
    noticeId: reqStr(),
    cpvCode: reqStr(),
    publicationDate: reqTs(),
    deadlineDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernorPhase = defineCreateObjectAction({
  objectType: objGovernorPhase,
  apiName: "advance-governor-phase",
  displayName: "Advance Governor Phase",
  description: "Transitions the compliance governor workflow to the next phase for an operator.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "fulfill-compliance-obligation",
  displayName: "Fulfill Compliance Obligation",
  description: "Marks a compliance obligation as satisfied by the operator.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    legalBasis: reqStr(),
    isMandatory: reqBool(),
    dueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable audit record to the compliance ledger.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    recordedAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
