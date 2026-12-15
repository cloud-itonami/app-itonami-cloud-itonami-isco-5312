export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-531-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.teachersaidepractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Teachers Aide Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent teacher's aide practice where a classroom-support robot performs material setup and activity-station assistance under a governor-gated actor, maintaining its own a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/teachers-aide-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClassroomStation": "entityId",
  "AssistanceSession": "entityId",
  "SafetyRecord": "entityId",
  "GovernorPolicy": "entityId",
  "MaterialKit": "entityId",
  "PracticeProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "setup-station-materials": {
    "objectType": "ClassroomStation",
    "primaryKey": "entityId"
  },
  "open-assistance-session": {
    "objectType": "AssistanceSession",
    "primaryKey": "entityId"
  },
  "log-safety-event": {
    "objectType": "SafetyRecord",
    "primaryKey": "entityId"
  },
  "approve-high-risk-action": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "prepare-material-kit": {
    "objectType": "MaterialKit",
    "primaryKey": "entityId"
  },
  "close-assistance-session": {
    "objectType": "AssistanceSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
