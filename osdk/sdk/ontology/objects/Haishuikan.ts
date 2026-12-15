import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KisuiChui } from './KisuiChui.js';
import type { KyuusuiTen } from './KyuusuiTen.js';
import type { RoumokuHoukoku } from './RoumokuHoukoku.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace Haishuikan {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'installDate'
    | 'isBuried'
    | 'lastInspectionDate'
    | 'materialType'
    | 'pipeDiameterMm'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectedPipe: $SingleLinkAccessor<RoumokuHoukoku>;
    readonly servicePoints: KyuusuiTen.ObjectSet;
    readonly sourceReservoir: $SingleLinkAccessor<KisuiChui>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstallDate'
     */
    readonly installDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBuried'
     */
    readonly isBuried: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialType'
     */
    readonly materialType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipeDiameterMm'
     */
    readonly pipeDiameterMm: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Haishuikan, Haishuikan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Haishuikan.Props = keyof Haishuikan.Props,
  > = $Osdk.Instance<Haishuikan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Haishuikan.Props = keyof Haishuikan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Haishuikan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Haishuikan';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Haishuikan.ObjectSet;
    props: Haishuikan.Props;
    linksType: Haishuikan.Links;
    strictProps: Haishuikan.StrictProps;
    requiredProps: 'entityId';
    apiName: 'Haishuikan';
    description: 'A segment of the water distribution pipe network connecting reservoirs to service points.';
    displayName: '配水管 (Distribution Pipe)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      affectedPipe: $ObjectMetadata.Link<RoumokuHoukoku, false>;
      servicePoints: $ObjectMetadata.Link<KyuusuiTen, true>;
      sourceReservoir: $ObjectMetadata.Link<KisuiChui, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstallDate'
       */
      installDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBuried'
       */
      isBuried: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialType'
       */
      materialType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipeDiameterMm'
       */
      pipeDiameterMm: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Haishuikan';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const Haishuikan = {
  type: 'object',
  apiName: 'Haishuikan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Haishuikan',
  },
} satisfies Haishuikan & { internalDoNotUseMetadata: { rid: string } } as Haishuikan;
