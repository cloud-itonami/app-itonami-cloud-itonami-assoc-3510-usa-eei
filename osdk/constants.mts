export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-3510-usa-eei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-35-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.eeielectricpowerrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc3510UsaEe" as const;
export const ONTOLOGY_DISPLAY_NAME = "EEI Electric Power Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Edison Electric Institute (EEI) industry-association rule catalog aligned to ISIC 3510 (electric power generation, transmission and distribution), governing regulatory compliance fact" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/eei-electric-power-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "entityId",
  "AssociationMember": "entityId",
  "ComplianceFact": "entityId",
  "AuditLedgerEntry": "entityId",
  "FederationSource": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "assert-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "sync-federation-source": {
    "objectType": "FederationSource",
    "primaryKey": "entityId"
  },
  "publish-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
