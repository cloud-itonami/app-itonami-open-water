import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKyuusuiTen = defineObject({
  apiName: "KyuusuiTen",
  displayName: "Reservoir",
  pluralDisplayName: "Reservoirs",
  description: "A water storage reservoir or tank within the distribution network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reservoirName: str(),
    capacityCubicMeters: dbl(),
    commissionDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKisuiChui = defineObject({
  apiName: "KisuiChui",
  displayName: "Water Main",
  pluralDisplayName: "Water Mains",
  description: "A water distribution pipe segment connecting reservoirs to delivery points.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipeDiameterMm: int(),
    installDate: ts(),
    materialType: str(),
    isDecommissioned: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuishitsuSample = defineObject({
  apiName: "SuishitsuSample",
  displayName: "Water Quality Sample",
  pluralDisplayName: "Water Quality Samples",
  description: "A laboratory sample collected from the distribution system for quality testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleDate: ts(),
    phLevel: dbl(),
    turbidityNtu: dbl(),
    residualChlorineMgL: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKenshinRecord = defineObject({
  apiName: "KenshinRecord",
  displayName: "Meter Reading",
  pluralDisplayName: "Meter Readings",
  description: "A recorded meter reading from a water supply point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readingDate: ts(),
    cumulativeVolumeCubicMeters: dbl(),
    meterSerialNumber: str(),
    isEstimated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoumokuHoukoku = defineObject({
  apiName: "RoumokuHoukoku",
  displayName: "Leak Report",
  pluralDisplayName: "Leak Reports",
  description: "A reported water leak incident within the distribution network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportDate: ts(),
    severityLevel: str(),
    estimatedLossCubicMeters: dbl(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkReservoirFeedsPipe = defineLink({
  apiName: "reservoirFeedsPipe",
  one: {
    object: objKyuusuiTen,
    metadata: {
      apiName: "pipeSegments",
      displayName: "pipeSegments",
      pluralDisplayName: "pipeSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKisuiChui,
    metadata: {
      apiName: "sourceReservoir",
      displayName: "sourceReservoir",
      pluralDisplayName: "sourceReservoir",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipeHasSample = defineLink({
  apiName: "pipeHasSample",
  one: {
    object: objKisuiChui,
    metadata: {
      apiName: "qualitySamples",
      displayName: "qualitySamples",
      pluralDisplayName: "qualitySamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuishitsuSample,
    metadata: {
      apiName: "sampledPipe",
      displayName: "sampledPipe",
      pluralDisplayName: "sampledPipe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipeHasMeterReading = defineLink({
  apiName: "pipeHasMeterReading",
  one: {
    object: objKisuiChui,
    metadata: {
      apiName: "meterReadings",
      displayName: "meterReadings",
      pluralDisplayName: "meterReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKenshinRecord,
    metadata: {
      apiName: "meteredPipe",
      displayName: "meteredPipe",
      pluralDisplayName: "meteredPipe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipeHasLeakReport = defineLink({
  apiName: "pipeHasLeakReport",
  one: {
    object: objKisuiChui,
    metadata: {
      apiName: "leakReports",
      displayName: "leakReports",
      pluralDisplayName: "leakReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoumokuHoukoku,
    metadata: {
      apiName: "reportedPipe",
      displayName: "reportedPipe",
      pluralDisplayName: "reportedPipe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReservoirHasMeterReading = defineLink({
  apiName: "reservoirHasMeterReading",
  one: {
    object: objKyuusuiTen,
    metadata: {
      apiName: "meterReadings",
      displayName: "meterReadings",
      pluralDisplayName: "meterReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKenshinRecord,
    metadata: {
      apiName: "meteredReservoir",
      displayName: "meteredReservoir",
      pluralDisplayName: "meteredReservoir",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "openWaterDistributionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "openWaterDistributionGovernedRecords",
      displayName: "openWaterDistributionGovernedRecords",
      pluralDisplayName: "openWaterDistributionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyuusuiTen,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "openWaterDistributionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "openWaterDistributionDomainItems",
      displayName: "openWaterDistributionDomainItems",
      pluralDisplayName: "openWaterDistributionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyuusuiTen,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCollectWaterSample = defineCreateObjectAction({
  objectType: objSuishitsuSample,
  apiName: "collect-water-sample",
  displayName: "Collect Water Sample",
  description: "Record a new water quality sample from a pipe segment, capturing pH, turbidity, and residual chlorine measurements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleDate: reqTs(),
    phLevel: reqDbl(),
    turbidityNtu: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommissionReservoir = defineCreateObjectAction({
  objectType: objKyuusuiTen,
  apiName: "commission-reservoir",
  displayName: "Commission Reservoir",
  description: "Register a new reservoir into active service, setting its capacity and commission date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reservoirName: reqStr(),
    capacityCubicMeters: reqDbl(),
    commissionDate: reqTs(),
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
  displayName: "Record Meter Reading",
  description: "Log a new meter reading for a water main or reservoir, including cumulative volume and meter serial number.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readingDate: reqTs(),
    cumulativeVolumeCubicMeters: reqDbl(),
    meterSerialNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportLeak = defineCreateObjectAction({
  objectType: objRoumokuHoukoku,
  apiName: "report-leak",
  displayName: "Report Leak",
  description: "File a new leak report against a water main, classifying severity and estimating water loss.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportDate: reqTs(),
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
  displayName: "Resolve Leak",
  description: "Mark an existing leak report as fully resolved after repair work has been completed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportDate: reqTs(),
    severityLevel: reqStr(),
    estimatedLossCubicMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
