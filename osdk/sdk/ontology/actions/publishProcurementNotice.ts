import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProcurementNotice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cpvCode: {
      displayName: 'CpvCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDate: {
      displayName: 'DeadlineDate';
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
      nullable: true;
      type: 'string';
    };
    estimatedValueAlb: {
      displayName: 'EstimatedValueAlb';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isUrgentProcedure: {
      displayName: 'IsUrgentProcedure';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    noticeId: {
      displayName: 'NoticeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Records a new procurement notice published in SEPP for tracking.
   */
  export interface Params {
    readonly cpvCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValueAlb?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUrgentProcedure?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly noticeId: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new procurement notice published in SEPP for tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProcurementNotice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProcurementNotice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new procurement notice published in SEPP for tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cpvCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} deadlineDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} [estimatedValueAlb]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgentProcedure]
 * @param {ActionParam.PrimitiveType<"string">} noticeId
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProcurementNotice extends ActionDefinition<publishProcurementNotice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProcurementNotice';
    description: 'Records a new procurement notice published in SEPP for tracking.';
    displayName: 'Publish Procurement Notice';
    modifiedEntities: {
      ProcurementNotice: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProcurementNotice.ParamsDefinition;
    rid: 'ri.action.publish-procurement-notice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-procurement-notice';

    signatures: publishProcurementNotice.Signatures;
  };
  apiName: 'publishProcurementNotice';
  type: 'action';
  unsanitizedApiName: 'publish-procurement-notice';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProcurementNotice: publishProcurementNotice = {
  apiName: 'publishProcurementNotice',
  type: 'action',
  unsanitizedApiName: 'publish-procurement-notice',
  osdkMetadata: $osdkMetadata,
};
