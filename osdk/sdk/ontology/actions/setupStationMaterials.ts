import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace setupStationMaterials {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacity: {
      displayName: 'Capacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSetupTimestamp: {
      displayName: 'LastSetupTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    roomLabel: {
      displayName: 'RoomLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stationCode: {
      displayName: 'StationCode';
      multiplicity: false;
      nullable: false;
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
   * Triggers the classroom-support robot to perform physical material setup for a classroom station, logging the action under the current assistance session.
   */
  export interface Params {
    readonly capacity: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSetupTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly roomLabel: ActionParam.PrimitiveType<'string'>;

    readonly stationCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the classroom-support robot to perform physical material setup for a classroom station, logging the action under the current assistance session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: setupStationMaterials.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<setupStationMaterials.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the classroom-support robot to perform physical material setup for a classroom station, logging the action under the current assistance session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSetupTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} roomLabel
 * @param {ActionParam.PrimitiveType<"string">} stationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface setupStationMaterials extends ActionDefinition<setupStationMaterials.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setupStationMaterials';
    description: 'Triggers the classroom-support robot to perform physical material setup for a classroom station, logging the action under the current assistance session.';
    displayName: 'Setup Station Materials';
    modifiedEntities: {
      ClassroomStation: {
        created: true;
        modified: false;
      };
    };
    parameters: setupStationMaterials.ParamsDefinition;
    rid: 'ri.action.setup-station-materials';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'setup-station-materials';

    signatures: setupStationMaterials.Signatures;
  };
  apiName: 'setupStationMaterials';
  type: 'action';
  unsanitizedApiName: 'setup-station-materials';
  osdkMetadata: typeof $osdkMetadata;
}

export const setupStationMaterials: setupStationMaterials = {
  apiName: 'setupStationMaterials',
  type: 'action',
  unsanitizedApiName: 'setup-station-materials',
  osdkMetadata: $osdkMetadata,
};
