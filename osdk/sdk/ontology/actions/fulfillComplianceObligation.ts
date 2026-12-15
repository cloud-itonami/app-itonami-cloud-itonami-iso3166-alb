import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillComplianceObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dueDate: {
      displayName: 'DueDate';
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
    executionMode: {
      displayName: 'ExecutionMode';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    legalBasis: {
      displayName: 'LegalBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noticeId: {
      displayName: 'NoticeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    penaltyDescription: {
      displayName: 'PenaltyDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Marks a compliance obligation as satisfied by the operator.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory: ActionParam.PrimitiveType<'boolean'>;

    readonly legalBasis: ActionParam.PrimitiveType<'string'>;

    readonly noticeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly obligationId: ActionParam.PrimitiveType<'string'>;

    readonly penaltyDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly provisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a compliance obligation as satisfied by the operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillComplianceObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillComplianceObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a compliance obligation as satisfied by the operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMandatory
 * @param {ActionParam.PrimitiveType<"string">} legalBasis
 * @param {ActionParam.PrimitiveType<"string">} [noticeId]
 * @param {ActionParam.PrimitiveType<"string">} obligationId
 * @param {ActionParam.PrimitiveType<"string">} [penaltyDescription]
 * @param {ActionParam.PrimitiveType<"string">} [provisionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillComplianceObligation extends ActionDefinition<fulfillComplianceObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillComplianceObligation';
    description: 'Marks a compliance obligation as satisfied by the operator.';
    displayName: 'Fulfill Compliance Obligation';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillComplianceObligation.ParamsDefinition;
    rid: 'ri.action.fulfill-compliance-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-compliance-obligation';

    signatures: fulfillComplianceObligation.Signatures;
  };
  apiName: 'fulfillComplianceObligation';
  type: 'action';
  unsanitizedApiName: 'fulfill-compliance-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillComplianceObligation: fulfillComplianceObligation = {
  apiName: 'fulfillComplianceObligation',
  type: 'action',
  unsanitizedApiName: 'fulfill-compliance-obligation',
  osdkMetadata: $osdkMetadata,
};
