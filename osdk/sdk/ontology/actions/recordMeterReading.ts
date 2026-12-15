import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMeterReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cumulativeVolumeCubicMeters: {
      displayName: 'CumulativeVolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isEstimated: {
      displayName: 'IsEstimated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    readerId: {
      displayName: 'ReaderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readingDate: {
      displayName: 'ReadingDate';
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
   * Log a new meter reading for a service point, updating cumulative volume.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cumulativeVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEstimated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly readerId: ActionParam.PrimitiveType<'string'>;

    readonly readingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new meter reading for a service point, updating cumulative volume.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMeterReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMeterReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new meter reading for a service point, updating cumulative volume.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} cumulativeVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEstimated]
 * @param {ActionParam.PrimitiveType<"string">} readerId
 * @param {ActionParam.PrimitiveType<"timestamp">} readingDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMeterReading extends ActionDefinition<recordMeterReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMeterReading';
    description: 'Log a new meter reading for a service point, updating cumulative volume.';
    displayName: '検針記録 (Record Meter Reading)';
    modifiedEntities: {
      KenshinRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMeterReading.ParamsDefinition;
    rid: 'ri.action.record-meter-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-meter-reading';

    signatures: recordMeterReading.Signatures;
  };
  apiName: 'recordMeterReading';
  type: 'action';
  unsanitizedApiName: 'record-meter-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMeterReading: recordMeterReading = {
  apiName: 'recordMeterReading',
  type: 'action',
  unsanitizedApiName: 'record-meter-reading',
  osdkMetadata: $osdkMetadata,
};
