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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    meterSerialNumber: {
      displayName: 'MeterSerialNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    readingDate: {
      displayName: 'ReadingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Log a new meter reading for a water main or reservoir, including cumulative volume and meter serial number.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cumulativeVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEstimated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meterSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly readingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new meter reading for a water main or reservoir, including cumulative volume and meter serial number.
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
 * Log a new meter reading for a water main or reservoir, including cumulative volume and meter serial number.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} cumulativeVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEstimated]
 * @param {ActionParam.PrimitiveType<"string">} meterSerialNumber
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} readingDate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMeterReading extends ActionDefinition<recordMeterReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMeterReading';
    description: 'Log a new meter reading for a water main or reservoir, including cumulative volume and meter serial number.';
    displayName: 'Record Meter Reading';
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
