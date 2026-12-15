export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2142" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-214-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitycivilengineeringisco2142" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2142" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Civil Engineers Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2142 (Civil Engineers) covering structural proposals, load-capacity governance, material-grade validation, and robotics-gated execution workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-civil-engineering-isco-2142-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StructuralProposal": "entityId",
  "RegisteredStructure": "entityId",
  "GovernanceDecision": "entityId",
  "AdvisorAssessment": "entityId",
  "RoboticsExecutionGate": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-structural-proposal": {
    "objectType": "StructuralProposal",
    "primaryKey": "entityId"
  },
  "render-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "unlock-robotics-gate": {
    "objectType": "RoboticsExecutionGate",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-structure": {
    "objectType": "RegisteredStructure",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
