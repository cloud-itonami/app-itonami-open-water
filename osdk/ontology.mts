import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-open-water under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKisuiChui = defineObject({
  apiName: "KisuiChui",
  displayName: "配水池 (Reservoir)",
  pluralDisplayName: "配水池 (Reservoir)s",
  description: "A water storage facility (reservoir or tank) that feeds the distribution network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    capacityCubicMeters: dbl(),
    elevationMeters: dbl(),
    commissionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHaishuikan = defineObject({
  apiName: "Haishuikan",
  displayName: "配水管 (Distribution Pipe)",
  pluralDisplayName: "配水管 (Distribution Pipe)s",
  description: "A segment of the water distribution pipe network connecting reservoirs to service points.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipeDiameterMm: int(),
    materialType: str(),
    installDate: ts(),
    lastInspectionDate: ts(),
    isBuried: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKyuusuiTen = defineObject({
  apiName: "KyuusuiTen",
  displayName: "給水点 (Service Point)",
  pluralDisplayName: "給水点 (Service Point)s",
  description: "A point of water delivery to a consumer, such as a household connection or commercial tap.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    addressLabel: str(),
    serviceType: str(),
    meterReading: dbl(),
    lastMeterReadDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoumokuHoukoku = defineObject({
  apiName: "RoumokuHoukoku",
  displayName: "漏水報告 (Leak Report)",
  pluralDisplayName: "漏水報告 (Leak Report)s",
  description: "A reported water leak event on the distribution network, with severity classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportedDate: ts(),
    severityLevel: str(),
    estimatedLossCubicMeters: dbl(),
    isResolved: bool(),
    resolvedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuishitsuSample = defineObject({
  apiName: "SuishitsuSample",
  displayName: "水質サンプル (Water Quality Sample)",
  pluralDisplayName: "水質サンプル (Water Quality Sample)s",
  description: "A water quality test sample collected from the distribution network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionDate: ts(),
    phValue: dbl(),
    turbidityNtu: dbl(),
    residualChlorineMgL: dbl(),
    isAlertTriggered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKenshinRecord = defineObject({
  apiName: "KenshinRecord",
  displayName: "検針記録 (Meter Reading Record)",
  pluralDisplayName: "検針記録 (Meter Reading Record)s",
  description: "A recorded meter reading event for a service point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readingDate: ts(),
    cumulativeVolumeCubicMeters: dbl(),
    readerId: str(),
    isEstimated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFeedsFromReservoir = defineLink({
  apiName: "feedsFromReservoir",
  one: {
    object: objKisuiChui,
    metadata: {
      apiName: "pipeSegments",
      displayName: "pipeSegments",
      pluralDisplayName: "pipeSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHaishuikan,
    metadata: {
      apiName: "sourceReservoir",
      displayName: "sourceReservoir",
      pluralDisplayName: "sourceReservoir",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliversToServicePoint = defineLink({
  apiName: "deliversToServicePoint",
  one: {
    object: objHaishuikan,
    metadata: {
      apiName: "servicePoints",
      displayName: "servicePoints",
      pluralDisplayName: "servicePoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyuusuiTen,
    metadata: {
      apiName: "supplyPipe",
      displayName: "supplyPipe",
      pluralDisplayName: "supplyPipe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOccursOnPipe = defineLink({
  apiName: "occursOnPipe",
  one: {
    object: objRoumokuHoukoku,
    metadata: {
      apiName: "leakReports",
      displayName: "leakReports",
      pluralDisplayName: "leakReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHaishuikan,
    metadata: {
      apiName: "affectedPipe",
      displayName: "affectedPipe",
      pluralDisplayName: "affectedPipe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectedFromPoint = defineLink({
  apiName: "collectedFromPoint",
  one: {
    object: objSuishitsuSample,
    metadata: {
      apiName: "qualitySamples",
      displayName: "qualitySamples",
      pluralDisplayName: "qualitySamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyuusuiTen,
    metadata: {
      apiName: "samplingPoint",
      displayName: "samplingPoint",
      pluralDisplayName: "samplingPoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsForPoint = defineLink({
  apiName: "recordsForPoint",
  one: {
    object: objKenshinRecord,
    metadata: {
      apiName: "readingRecords",
      displayName: "readingRecords",
      pluralDisplayName: "readingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyuusuiTen,
    metadata: {
      apiName: "meteredPoint",
      displayName: "meteredPoint",
      pluralDisplayName: "meteredPoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionReportLeak = defineCreateObjectAction({
  objectType: objRoumokuHoukoku,
  apiName: "report-leak",
  displayName: "漏水報告 (Report Leak)",
  description: "Create a new leak report against a distribution pipe segment, assigning initial severity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportedDate: reqTs(),
    severityLevel: reqStr(),
    estimatedLossCubicMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveLeak = defineCreateObjectAction({
  objectType: objRoumokuHoukoku,
  apiName: "resolve-leak",
  displayName: "漏水解決 (Resolve Leak)",
  description: "Mark an existing leak report as resolved and record the resolution date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportedDate: reqTs(),
    severityLevel: reqStr(),
    estimatedLossCubicMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMeterReading = defineCreateObjectAction({
  objectType: objKenshinRecord,
  apiName: "record-meter-reading",
  displayName: "検針記録 (Record Meter Reading)",
  description: "Log a new meter reading for a service point, updating cumulative volume.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readingDate: reqTs(),
    cumulativeVolumeCubicMeters: reqDbl(),
    readerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCollectWaterSample = defineCreateObjectAction({
  objectType: objSuishitsuSample,
  apiName: "collect-water-sample",
  displayName: "水質採取 (Collect Water Sample)",
  description: "Register a new water quality sample collected from a service point or pipe.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionDate: reqTs(),
    phValue: reqDbl(),
    turbidityNtu: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionReservoir = defineCreateObjectAction({
  objectType: objKisuiChui,
  apiName: "commission-reservoir",
  displayName: "配水池稼働 (Commission Reservoir)",
  description: "Activate a newly built reservoir and set its commission date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    capacityCubicMeters: reqDbl(),
    elevationMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
