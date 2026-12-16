import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace collectWaterSample {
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    phLevel: {
      displayName: 'PhLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    residualChlorineMgL: {
      displayName: 'ResidualChlorineMgL';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sampleDate: {
      displayName: 'SampleDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    turbidityNtu: {
      displayName: 'TurbidityNtu';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record a new water quality sample from a pipe segment, capturing pH, turbidity, and residual chlorine measurements.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly phLevel: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly residualChlorineMgL?: ActionParam.PrimitiveType<'double'> | null;

    readonly sampleDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly turbidityNtu: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new water quality sample from a pipe segment, capturing pH, turbidity, and residual chlorine measurements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: collectWaterSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<collectWaterSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new water quality sample from a pipe segment, capturing pH, turbidity, and residual chlorine measurements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} phLevel
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [residualChlorineMgL]
 * @param {ActionParam.PrimitiveType<"timestamp">} sampleDate
 * @param {ActionParam.PrimitiveType<"double">} turbidityNtu
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface collectWaterSample extends ActionDefinition<collectWaterSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'collectWaterSample';
    description: 'Record a new water quality sample from a pipe segment, capturing pH, turbidity, and residual chlorine measurements.';
    displayName: 'Collect Water Sample';
    modifiedEntities: {
      SuishitsuSample: {
        created: true;
        modified: false;
      };
    };
    parameters: collectWaterSample.ParamsDefinition;
    rid: 'ri.action.collect-water-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'collect-water-sample';

    signatures: collectWaterSample.Signatures;
  };
  apiName: 'collectWaterSample';
  type: 'action';
  unsanitizedApiName: 'collect-water-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const collectWaterSample: collectWaterSample = {
  apiName: 'collectWaterSample',
  type: 'action',
  unsanitizedApiName: 'collect-water-sample',
  osdkMetadata: $osdkMetadata,
};
