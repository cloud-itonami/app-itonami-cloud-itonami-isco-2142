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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2142 under ADR-2608130100 and ADR-0093.",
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

export const objStructuralProposal = defineObject({
  apiName: "StructuralProposal",
  displayName: "Structural Proposal",
  pluralDisplayName: "Structural Proposals",
  description: "A proposed civil engineering design or structural intervention submitted for governance review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    title: str(),
    designDescription: str(),
    proposedMaterialGrade: str(),
    estimatedLoad: dbl(),
    submissionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegisteredStructure = defineObject({
  apiName: "RegisteredStructure",
  displayName: "Registered Structure",
  pluralDisplayName: "Registered Structures",
  description: "A civil engineering structure registered in the ontology with approved material grades and allowable capacity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    structureId: str(),
    location: str(),
    allowableCapacity: dbl(),
    approvedGrades: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The outcome of the governor pipeline (intake → advise → govern → decide → commit/hold) for a structural proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    outcome: str(),
    utilizationRatio: dbl(),
    gradeValid: bool(),
    humanApprovalRequired: bool(),
    decisionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorAssessment = defineObject({
  apiName: "AdvisorAssessment",
  displayName: "Advisor Assessment",
  pluralDisplayName: "Advisor Assessments",
  description: "An advisory assessment produced by the CivilEngineersAdvisor node in the langgraph pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    recommendation: str(),
    riskScore: dbl(),
    complianceNotes: str(),
    assessmentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsExecutionGate = defineObject({
  apiName: "RoboticsExecutionGate",
  displayName: "Robotics Execution Gate",
  pluralDisplayName: "Robotics Execution Gates",
  description: "A gate record tracking whether physical execution of a governance-approved proposal is permitted under robotics constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    isUnlocked: bool(),
    requiredTechnologies: str(),
    unlockTimestamp: ts(),
    executionWindow: str(),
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
  description: "An immutable audit record capturing a state transition or decision in the governance pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    eventType: str(),
    actorIdentity: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalForStructure = defineLink({
  apiName: "proposalForStructure",
  one: {
    object: objStructuralProposal,
    metadata: {
      apiName: "structureRecord",
      displayName: "structureRecord",
      pluralDisplayName: "structureRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegisteredStructure,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionForProposal = defineLink({
  apiName: "decisionForProposal",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "proposalRecord",
      displayName: "proposalRecord",
      pluralDisplayName: "proposalRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStructuralProposal,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentForProposal = defineLink({
  apiName: "assessmentForProposal",
  one: {
    object: objAdvisorAssessment,
    metadata: {
      apiName: "proposalRecord",
      displayName: "proposalRecord",
      pluralDisplayName: "proposalRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStructuralProposal,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateForDecision = defineLink({
  apiName: "gateForDecision",
  one: {
    object: objRoboticsExecutionGate,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryForDecision = defineLink({
  apiName: "ledgerEntryForDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitStructuralProposal = defineCreateObjectAction({
  objectType: objStructuralProposal,
  apiName: "submit-structural-proposal",
  displayName: "Submit Structural Proposal",
  description: "Creates a new structural proposal and sets its status to pending for governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    title: reqStr(),
    designDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-decision",
  displayName: "Render Governance Decision",
  description: "Executes the governor pipeline decision logic (utilization check, grade membership check) and records the outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    outcome: reqStr(),
    utilizationRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUnlockRoboticsGate = defineCreateObjectAction({
  objectType: objRoboticsExecutionGate,
  apiName: "unlock-robotics-gate",
  displayName: "Unlock Robotics Execution Gate",
  description: "Unlocks the robotics execution gate for a governance-approved decision, verifying all required technologies are satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    isUnlocked: reqBool(),
    requiredTechnologies: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable audit entry to the ledger for a governance pipeline state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterStructure = defineCreateObjectAction({
  objectType: objRegisteredStructure,
  apiName: "register-structure",
  displayName: "Register Structure",
  description: "Registers a new civil engineering structure with its allowable capacity and approved material grades.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    structureId: reqStr(),
    location: reqStr(),
    allowableCapacity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
