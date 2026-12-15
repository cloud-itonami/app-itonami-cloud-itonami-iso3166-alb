import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOperatorEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualRevenueAlb: {
      displayName: 'AnnualRevenueAlb';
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
    isForeignOwned: {
      displayName: 'IsForeignOwned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    legalForm: {
      displayName: 'LegalForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
   * Registers a new market-entry operator entity in the ontology with initial business details.
   */
  export interface Params {
    readonly annualRevenueAlb?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isForeignOwned: ActionParam.PrimitiveType<'boolean'>;

    readonly legalForm: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new market-entry operator entity in the ontology with initial business details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOperatorEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOperatorEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new market-entry operator entity in the ontology with initial business details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualRevenueAlb]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isForeignOwned
 * @param {ActionParam.PrimitiveType<"string">} legalForm
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOperatorEntity extends ActionDefinition<registerOperatorEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOperatorEntity';
    description: 'Registers a new market-entry operator entity in the ontology with initial business details.';
    displayName: 'Register Operator Entity';
    modifiedEntities: {
      OperatorEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOperatorEntity.ParamsDefinition;
    rid: 'ri.action.register-operator-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-operator-entity';

    signatures: registerOperatorEntity.Signatures;
  };
  apiName: 'registerOperatorEntity';
  type: 'action';
  unsanitizedApiName: 'register-operator-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOperatorEntity: registerOperatorEntity = {
  apiName: 'registerOperatorEntity',
  type: 'action',
  unsanitizedApiName: 'register-operator-entity',
  osdkMetadata: $osdkMetadata,
};
