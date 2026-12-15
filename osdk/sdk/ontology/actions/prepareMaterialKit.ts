import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace prepareMaterialKit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isPrepared: {
      displayName: 'IsPrepared';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    itemCount: {
      displayName: 'ItemCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    kitCategory: {
      displayName: 'KitCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kitLabel: {
      displayName: 'KitLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preparedAt: {
      displayName: 'PreparedAt';
      multiplicity: false;
      nullable: true;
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
   * Initiates robot-driven verification and packing of all items in a material kit for deployment to a classroom station.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrepared: ActionParam.PrimitiveType<'boolean'>;

    readonly itemCount: ActionParam.PrimitiveType<'integer'>;

    readonly kitCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly kitLabel: ActionParam.PrimitiveType<'string'>;

    readonly preparedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates robot-driven verification and packing of all items in a material kit for deployment to a classroom station.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: prepareMaterialKit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<prepareMaterialKit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates robot-driven verification and packing of all items in a material kit for deployment to a classroom station.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPrepared
 * @param {ActionParam.PrimitiveType<"integer">} itemCount
 * @param {ActionParam.PrimitiveType<"string">} [kitCategory]
 * @param {ActionParam.PrimitiveType<"string">} kitLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [preparedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface prepareMaterialKit extends ActionDefinition<prepareMaterialKit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'prepareMaterialKit';
    description: 'Initiates robot-driven verification and packing of all items in a material kit for deployment to a classroom station.';
    displayName: 'Prepare Material Kit';
    modifiedEntities: {
      MaterialKit: {
        created: true;
        modified: false;
      };
    };
    parameters: prepareMaterialKit.ParamsDefinition;
    rid: 'ri.action.prepare-material-kit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'prepare-material-kit';

    signatures: prepareMaterialKit.Signatures;
  };
  apiName: 'prepareMaterialKit';
  type: 'action';
  unsanitizedApiName: 'prepare-material-kit';
  osdkMetadata: typeof $osdkMetadata;
}

export const prepareMaterialKit: prepareMaterialKit = {
  apiName: 'prepareMaterialKit',
  type: 'action',
  unsanitizedApiName: 'prepare-material-kit',
  osdkMetadata: $osdkMetadata,
};
