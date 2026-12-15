import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveLeak {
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
    estimatedLossCubicMeters: {
      displayName: 'EstimatedLossCubicMeters';
      multiplicity: false;
      nullable: false;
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportedDate: {
      displayName: 'ReportedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolvedDate: {
      displayName: 'ResolvedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Mark an existing leak report as resolved and record the resolution date.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedLossCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolvedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an existing leak report as resolved and record the resolution date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveLeak.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveLeak.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an existing leak report as resolved and record the resolution date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedLossCubicMeters
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedDate]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveLeak extends ActionDefinition<resolveLeak.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveLeak';
    description: 'Mark an existing leak report as resolved and record the resolution date.';
    displayName: '漏水解決 (Resolve Leak)';
    modifiedEntities: {
      RoumokuHoukoku: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveLeak.ParamsDefinition;
    rid: 'ri.action.resolve-leak';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-leak';

    signatures: resolveLeak.Signatures;
  };
  apiName: 'resolveLeak';
  type: 'action';
  unsanitizedApiName: 'resolve-leak';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveLeak: resolveLeak = {
  apiName: 'resolveLeak',
  type: 'action',
  unsanitizedApiName: 'resolve-leak',
  osdkMetadata: $osdkMetadata,
};
