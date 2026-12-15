import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assertComplianceFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assertedAt: {
      displayName: 'AssertedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceUri: {
      displayName: 'EvidenceUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factHash: {
      displayName: 'FactHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new compliance fact linking a member to a rule, computing the fact hash and recording the assertion timestamp.
   */
  export interface Params {
    readonly assertedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceUri: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factHash: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new compliance fact linking a member to a rule, computing the fact hash and recording the assertion timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assertComplianceFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assertComplianceFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new compliance fact linking a member to a rule, computing the fact hash and recording the assertion timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assertedAt
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceUri
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factHash
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assertComplianceFact extends ActionDefinition<assertComplianceFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assertComplianceFact';
    description: 'Create a new compliance fact linking a member to a rule, computing the fact hash and recording the assertion timestamp.';
    displayName: 'Assert Compliance Fact';
    modifiedEntities: {
      ComplianceFact: {
        created: true;
        modified: false;
      };
    };
    parameters: assertComplianceFact.ParamsDefinition;
    rid: 'ri.action.assert-compliance-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assert-compliance-fact';

    signatures: assertComplianceFact.Signatures;
  };
  apiName: 'assertComplianceFact';
  type: 'action';
  unsanitizedApiName: 'assert-compliance-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const assertComplianceFact: assertComplianceFact = {
  apiName: 'assertComplianceFact',
  type: 'action',
  unsanitizedApiName: 'assert-compliance-fact',
  osdkMetadata: $osdkMetadata,
};
