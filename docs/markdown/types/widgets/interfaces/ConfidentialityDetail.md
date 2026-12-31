[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/widgets](../README.md) / ConfidentialityDetail

# Interface: ConfidentialityDetail

Defined in: [types/widgets.ts:236](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/widgets.ts#L236)

Detail interface for confidentiality component information

## Extends

- [`CIADetails`](../../cia-services/interfaces/CIADetails.md)

## Properties

### description

> **description**: `string`

Defined in: [types/cia-services.ts:224](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L224)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`description`](../../cia-services/interfaces/CIADetails.md#description)

***

### technical

> **technical**: `string`

Defined in: [types/cia-services.ts:225](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L225)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`technical`](../../cia-services/interfaces/CIADetails.md#technical)

***

### businessImpact

> **businessImpact**: `string`

Defined in: [types/cia-services.ts:226](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L226)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`businessImpact`](../../cia-services/interfaces/CIADetails.md#businessimpact)

***

### capex?

> `optional` **capex?**: `number`

Defined in: [types/cia-services.ts:229](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L229)

Capital expenditure in USD. Canonical values: BASE_IMPLEMENTATION_COSTS in constants/costConstants.

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`capex`](../../cia-services/interfaces/CIADetails.md#capex)

***

### opex?

> `optional` **opex?**: `number`

Defined in: [types/cia-services.ts:231](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L231)

Annual operational expenditure in USD. Canonical values: BASE_IMPLEMENTATION_COSTS in constants/costConstants.

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`opex`](../../cia-services/interfaces/CIADetails.md#opex)

***

### bg?

> `optional` **bg?**: `string`

Defined in: [types/cia-services.ts:233](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L233)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`bg`](../../cia-services/interfaces/CIADetails.md#bg)

***

### text?

> `optional` **text?**: `string`

Defined in: [types/cia-services.ts:234](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L234)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`text`](../../cia-services/interfaces/CIADetails.md#text)

***

### recommendations

> **recommendations**: `string`[]

Defined in: [types/cia-services.ts:236](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L236)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`recommendations`](../../cia-services/interfaces/CIADetails.md#recommendations)

***

### businessImpactDetails?

> `optional` **businessImpactDetails?**: [`BusinessImpactDetails`](../../cia-services/interfaces/BusinessImpactDetails.md)

Defined in: [types/cia-services.ts:238](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L238)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`businessImpactDetails`](../../cia-services/interfaces/CIADetails.md#businessimpactdetails)

***

### uptime?

> `optional` **uptime?**: `string`

Defined in: [types/cia-services.ts:240](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L240)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`uptime`](../../cia-services/interfaces/CIADetails.md#uptime)

***

### rto?

> `optional` **rto?**: `string`

Defined in: [types/cia-services.ts:241](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L241)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`rto`](../../cia-services/interfaces/CIADetails.md#rto)

***

### rpo?

> `optional` **rpo?**: `string`

Defined in: [types/cia-services.ts:242](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L242)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`rpo`](../../cia-services/interfaces/CIADetails.md#rpo)

***

### mttr?

> `optional` **mttr?**: `string`

Defined in: [types/cia-services.ts:243](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L243)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`mttr`](../../cia-services/interfaces/CIADetails.md#mttr)

***

### sla?

> `optional` **sla?**: `string`

Defined in: [types/cia-services.ts:244](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L244)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`sla`](../../cia-services/interfaces/CIADetails.md#sla)

***

### validationMethod?

> `optional` **validationMethod?**: `string`

Defined in: [types/cia-services.ts:246](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L246)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`validationMethod`](../../cia-services/interfaces/CIADetails.md#validationmethod)

***

### validationLevel?

> `optional` **validationLevel?**: `string`

Defined in: [types/cia-services.ts:247](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L247)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`validationLevel`](../../cia-services/interfaces/CIADetails.md#validationlevel)

***

### errorRate?

> `optional` **errorRate?**: `string`

Defined in: [types/cia-services.ts:248](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L248)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`errorRate`](../../cia-services/interfaces/CIADetails.md#errorrate)

***

### privacyImpact?

> `optional` **privacyImpact?**: `string`

Defined in: [types/cia-services.ts:251](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L251)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`privacyImpact`](../../cia-services/interfaces/CIADetails.md#privacyimpact)

***

### implementationComplexity?

> `optional` **implementationComplexity?**: `string`

Defined in: [types/cia-services.ts:253](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L253)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`implementationComplexity`](../../cia-services/interfaces/CIADetails.md#implementationcomplexity)

***

### maintenanceRequirements?

> `optional` **maintenanceRequirements?**: `string`

Defined in: [types/cia-services.ts:254](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L254)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`maintenanceRequirements`](../../cia-services/interfaces/CIADetails.md#maintenancerequirements)

***

### requiredExpertise?

> `optional` **requiredExpertise?**: `string`

Defined in: [types/cia-services.ts:255](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L255)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`requiredExpertise`](../../cia-services/interfaces/CIADetails.md#requiredexpertise)

***

### controlFamily?

> `optional` **controlFamily?**: `string`[]

Defined in: [types/cia-services.ts:256](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L256)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`controlFamily`](../../cia-services/interfaces/CIADetails.md#controlfamily)

***

### applicableFrameworks?

> `optional` **applicableFrameworks?**: `string`[]

Defined in: [types/cia-services.ts:257](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L257)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`applicableFrameworks`](../../cia-services/interfaces/CIADetails.md#applicableframeworks)

***

### businessPerspective?

> `optional` **businessPerspective?**: `string`

Defined in: [types/cia-services.ts:259](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L259)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`businessPerspective`](../../cia-services/interfaces/CIADetails.md#businessperspective)

***

### implementationSteps?

> `optional` **implementationSteps?**: `string`[]

Defined in: [types/cia-services.ts:260](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L260)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`implementationSteps`](../../cia-services/interfaces/CIADetails.md#implementationsteps)

***

### effort?

> `optional` **effort?**: [`ImplementationEffort`](../../cia-services/interfaces/ImplementationEffort.md)

Defined in: [types/cia-services.ts:261](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L261)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`effort`](../../cia-services/interfaces/CIADetails.md#effort)

***

### keyImpact?

> `optional` **keyImpact?**: `string`

Defined in: [types/cia-services.ts:262](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L262)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`keyImpact`](../../cia-services/interfaces/CIADetails.md#keyimpact)

***

### metric?

> `optional` **metric?**: `string`

Defined in: [types/cia-services.ts:263](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L263)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`metric`](../../cia-services/interfaces/CIADetails.md#metric)

***

### valuePoints?

> `optional` **valuePoints?**: `string`[]

Defined in: [types/cia-services.ts:264](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L264)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`valuePoints`](../../cia-services/interfaces/CIADetails.md#valuepoints)

***

### roiEstimate?

> `optional` **roiEstimate?**: [`ROIEstimate`](../../cia-services/interfaces/ROIEstimate.md)

Defined in: [types/cia-services.ts:265](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L265)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`roiEstimate`](../../cia-services/interfaces/CIADetails.md#roiestimate)

***

### implementationConsiderations?

> `optional` **implementationConsiderations?**: `string`

Defined in: [types/cia-services.ts:266](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L266)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`implementationConsiderations`](../../cia-services/interfaces/CIADetails.md#implementationconsiderations)

***

### securityIcon?

> `optional` **securityIcon?**: `string`

Defined in: [types/cia-services.ts:268](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L268)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`securityIcon`](../../cia-services/interfaces/CIADetails.md#securityicon)

***

### complianceImpact?

> `optional` **complianceImpact?**: [`ComplianceImpact`](../../cia-services/interfaces/ComplianceImpact.md)

Defined in: [types/cia-services.ts:269](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L269)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`complianceImpact`](../../cia-services/interfaces/CIADetails.md#complianceimpact)

***

### codeExamples?

> `optional` **codeExamples?**: [`CodeExample`](../../cia-services/interfaces/CodeExample.md)[]

Defined in: [types/cia-services.ts:271](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L271)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`codeExamples`](../../cia-services/interfaces/CIADetails.md#codeexamples)

***

### technicalImplementation?

> `optional` **technicalImplementation?**: [`TechnicalImplementationDetails`](../../cia-services/interfaces/TechnicalImplementationDetails.md)

Defined in: [types/cia-services.ts:272](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L272)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`technicalImplementation`](../../cia-services/interfaces/CIADetails.md#technicalimplementation)

***

### expertise?

> `optional` **expertise?**: `string`

Defined in: [types/cia-services.ts:274](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L274)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`expertise`](../../cia-services/interfaces/CIADetails.md#expertise)

***

### timeframe?

> `optional` **timeframe?**: `string`

Defined in: [types/cia-services.ts:275](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L275)

#### Inherited from

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`timeframe`](../../cia-services/interfaces/CIADetails.md#timeframe)

***

### protectionMethod

> **protectionMethod**: `string`

Defined in: [types/widgets.ts:237](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/widgets.ts#L237)

#### Overrides

[`CIADetails`](../../cia-services/interfaces/CIADetails.md).[`protectionMethod`](../../cia-services/interfaces/CIADetails.md#protectionmethod)
