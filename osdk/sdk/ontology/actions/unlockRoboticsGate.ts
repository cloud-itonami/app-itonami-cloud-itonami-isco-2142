import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace unlockRoboticsGate {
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
    executionWindow: {
      displayName: 'ExecutionWindow';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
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
    isUnlocked: {
      displayName: 'IsUnlocked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requiredTechnologies: {
      displayName: 'RequiredTechnologies';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unlockTimestamp: {
      displayName: 'UnlockTimestamp';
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
   * Unlocks the robotics execution gate for a governance-approved decision, verifying all required technologies are satisfied.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionWindow?: ActionParam.PrimitiveType<'string'> | null;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUnlocked: ActionParam.PrimitiveType<'boolean'>;

    readonly requiredTechnologies: ActionParam.PrimitiveType<'string'>;

    readonly unlockTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Unlocks the robotics execution gate for a governance-approved decision, verifying all required technologies are satisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: unlockRoboticsGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<unlockRoboticsGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Unlocks the robotics execution gate for a governance-approved decision, verifying all required technologies are satisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [executionWindow]
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isUnlocked
 * @param {ActionParam.PrimitiveType<"string">} requiredTechnologies
 * @param {ActionParam.PrimitiveType<"timestamp">} [unlockTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface unlockRoboticsGate extends ActionDefinition<unlockRoboticsGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'unlockRoboticsGate';
    description: 'Unlocks the robotics execution gate for a governance-approved decision, verifying all required technologies are satisfied.';
    displayName: 'Unlock Robotics Execution Gate';
    modifiedEntities: {
      RoboticsExecutionGate: {
        created: true;
        modified: false;
      };
    };
    parameters: unlockRoboticsGate.ParamsDefinition;
    rid: 'ri.action.unlock-robotics-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'unlock-robotics-gate';

    signatures: unlockRoboticsGate.Signatures;
  };
  apiName: 'unlockRoboticsGate';
  type: 'action';
  unsanitizedApiName: 'unlock-robotics-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const unlockRoboticsGate: unlockRoboticsGate = {
  apiName: 'unlockRoboticsGate',
  type: 'action',
  unsanitizedApiName: 'unlock-robotics-gate',
  osdkMetadata: $osdkMetadata,
};
