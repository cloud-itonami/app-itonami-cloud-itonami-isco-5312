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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5312 under ADR-2608130100 and ADR-0093.",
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

export const objClassroomStation = defineObject({
  apiName: "ClassroomStation",
  displayName: "Classroom Station",
  pluralDisplayName: "Classroom Stations",
  description: "A physical activity station within a classroom that the support robot is assigned to set up and assist during sessions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    roomLabel: str(),
    capacity: int(),
    isActive: bool(),
    lastSetupTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssistanceSession = defineObject({
  apiName: "AssistanceSession",
  displayName: "Assistance Session",
  pluralDisplayName: "Assistance Sessions",
  description: "A logged session record capturing the robot's material setup and supervised activity-station assistance performed under the governor gate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionLabel: str(),
    startedAt: ts(),
    endedAt: ts(),
    robotId: str(),
    governorApprovalLevel: str(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyRecord = defineObject({
  apiName: "SafetyRecord",
  displayName: "Safety Record",
  pluralDisplayName: "Safety Records",
  description: "An immutable audit-ledger entry documenting a safety event, incident, or compliance check during an assistance session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordLabel: str(),
    severity: str(),
    occurredAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule defined by the Teachers Aide Governor that gates robot actions by risk level and requires human sign-off for high or safety-critical operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyLabel: str(),
    riskLevel: str(),
    requiresHumanSignoff: bool(),
    isActive: bool(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialKit = defineObject({
  apiName: "MaterialKit",
  displayName: "Material Kit",
  pluralDisplayName: "Material Kits",
  description: "A curated set of physical materials and equipment prepared by the robot for a specific classroom station or activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kitLabel: str(),
    itemCount: int(),
    isPrepared: bool(),
    preparedAt: ts(),
    kitCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeProfile = defineObject({
  apiName: "PracticeProfile",
  displayName: "Practice Profile",
  pluralDisplayName: "Practice Profiles",
  description: "The independent teacher's aide practice entity that owns the robot, governor, and all operational records, operating under its own OSS governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    practiceLabel: str(),
    iscoCode: str(),
    licenseType: str(),
    foundedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStationSessions = defineLink({
  apiName: "stationSessions",
  one: {
    object: objClassroomStation,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssistanceSession,
    metadata: {
      apiName: "station",
      displayName: "station",
      pluralDisplayName: "station",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionSafetyRecords = defineLink({
  apiName: "sessionSafetyRecords",
  one: {
    object: objAssistanceSession,
    metadata: {
      apiName: "safetyRecords",
      displayName: "safetyRecords",
      pluralDisplayName: "safetyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyRecord,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionMaterialKits = defineLink({
  apiName: "sessionMaterialKits",
  one: {
    object: objAssistanceSession,
    metadata: {
      apiName: "materialKits",
      displayName: "materialKits",
      pluralDisplayName: "materialKits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialKit,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicies = defineLink({
  apiName: "governorPolicies",
  one: {
    object: objPracticeProfile,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "practice",
      displayName: "practice",
      pluralDisplayName: "practice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGatedSessions = defineLink({
  apiName: "policyGatedSessions",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedSessions",
      displayName: "gatedSessions",
      pluralDisplayName: "gatedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssistanceSession,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSetupStationMaterials = defineCreateObjectAction({
  objectType: objClassroomStation,
  apiName: "setup-station-materials",
  displayName: "Setup Station Materials",
  description: "Triggers the classroom-support robot to perform physical material setup for a classroom station, logging the action under the current assistance session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stationCode: reqStr(),
    roomLabel: reqStr(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenAssistanceSession = defineCreateObjectAction({
  objectType: objAssistanceSession,
  apiName: "open-assistance-session",
  displayName: "Open Assistance Session",
  description: "Creates a new assistance session record and assigns the robot and governor policy gate for the session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyEvent = defineCreateObjectAction({
  objectType: objSafetyRecord,
  apiName: "log-safety-event",
  displayName: "Log Safety Event",
  description: "Appends an immutable audit-ledger entry to the safety record for a given assistance session, capturing the event details and severity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordLabel: reqStr(),
    severity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHighRiskAction = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "approve-high-risk-action",
  displayName: "Approve High-Risk Action",
  description: "Records human sign-off for a high or safety-critical action gated by the governor policy, such as direct one-on-one supervision of a minor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyLabel: reqStr(),
    riskLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPrepareMaterialKit = defineCreateObjectAction({
  objectType: objMaterialKit,
  apiName: "prepare-material-kit",
  displayName: "Prepare Material Kit",
  description: "Initiates robot-driven verification and packing of all items in a material kit for deployment to a classroom station.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kitLabel: reqStr(),
    itemCount: reqInt(),
    isPrepared: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseAssistanceSession = defineCreateObjectAction({
  objectType: objAssistanceSession,
  apiName: "close-assistance-session",
  displayName: "Close Assistance Session",
  description: "Finalizes an assistance session by recording the end timestamp, archiving safety records, and marking the session as completed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
