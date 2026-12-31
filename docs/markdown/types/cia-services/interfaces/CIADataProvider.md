[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/cia-services](../README.md) / CIADataProvider

# Interface: CIADataProvider

Defined in: [types/cia-services.ts:281](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L281)

Data provider for CIA security information

## Properties

### initialize?

> `optional` **initialize?**: () => `Promise`\<`boolean`\>

Defined in: [types/cia-services.ts:285](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L285)

Initialize the data provider

#### Returns

`Promise`\<`boolean`\>

***

### availabilityOptions

> **availabilityOptions**: `Record`\<[`SecurityLevel`](../../cia/type-aliases/SecurityLevel.md), [`CIADetails`](CIADetails.md)\>

Defined in: [types/cia-services.ts:287](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L287)

***

### integrityOptions

> **integrityOptions**: `Record`\<[`SecurityLevel`](../../cia/type-aliases/SecurityLevel.md), [`CIADetails`](CIADetails.md)\>

Defined in: [types/cia-services.ts:288](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L288)

***

### confidentialityOptions

> **confidentialityOptions**: `Record`\<[`SecurityLevel`](../../cia/type-aliases/SecurityLevel.md), [`CIADetails`](CIADetails.md)\>

Defined in: [types/cia-services.ts:289](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L289)

***

### roiEstimates

> **roiEstimates**: [`ROIEstimatesMap`](ROIEstimatesMap.md)

Defined in: [types/cia-services.ts:290](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L290)

***

### getDefaultSecurityIcon?

> `optional` **getDefaultSecurityIcon?**: (`level`) => `string`

Defined in: [types/cia-services.ts:295](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L295)

Get default security icon for a security level

#### Parameters

##### level

[`SecurityLevel`](../../cia/type-aliases/SecurityLevel.md)

#### Returns

`string`

***

### getDefaultExpertiseLevel?

> `optional` **getDefaultExpertiseLevel?**: (`level`) => `string`

Defined in: [types/cia-services.ts:300](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L300)

Get default expertise level for a security level

#### Parameters

##### level

[`SecurityLevel`](../../cia/type-aliases/SecurityLevel.md)

#### Returns

`string`

***

### getProtectionLevel?

> `optional` **getProtectionLevel?**: (`level`) => `string`

Defined in: [types/cia-services.ts:305](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L305)

Get protection level for a security level

#### Parameters

##### level

[`SecurityLevel`](../../cia/type-aliases/SecurityLevel.md)

#### Returns

`string`

***

### getDefaultValuePoints?

> `optional` **getDefaultValuePoints?**: (`level`) => `string`[]

Defined in: [types/cia-services.ts:310](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L310)

Get default value points for a security level

#### Parameters

##### level

[`SecurityLevel`](../../cia/type-aliases/SecurityLevel.md)

#### Returns

`string`[]

***

### getSecurityLevelRecommendations?

> `optional` **getSecurityLevelRecommendations?**: (`level`) => `Promise`\<`string`[]\>

Defined in: [types/cia-services.ts:315](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L315)

Get security level recommendations

#### Parameters

##### level

[`SecurityLevel`](../../cia/type-aliases/SecurityLevel.md)

#### Returns

`Promise`\<`string`[]\>

***

### getComplianceFrameworks?

> `optional` **getComplianceFrameworks?**: () => `Promise`\<[`ComplianceFramework`](../../compliance/interfaces/ComplianceFramework.md)[]\>

Defined in: [types/cia-services.ts:320](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L320)

Get compliance frameworks

#### Returns

`Promise`\<[`ComplianceFramework`](../../compliance/interfaces/ComplianceFramework.md)[]\>

***

### getComplianceRequirements?

> `optional` **getComplianceRequirements?**: () => `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [types/cia-services.ts:325](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L325)

Get compliance requirements

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### getBusinessImpact?

> `optional` **getBusinessImpact?**: () => `Promise`\<[`BusinessImpactDetails`](BusinessImpactDetails.md)\>

Defined in: [types/cia-services.ts:330](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L330)

Get business impact

#### Returns

`Promise`\<[`BusinessImpactDetails`](BusinessImpactDetails.md)\>

***

### getSecurityMetrics?

> `optional` **getSecurityMetrics?**: () => `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [types/cia-services.ts:335](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L335)

Get security metrics

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### getSecurityResources?

> `optional` **getSecurityResources?**: () => `Promise`\<[`SecurityResource`](../../securityResources/interfaces/SecurityResource.md)[]\>

Defined in: [types/cia-services.ts:340](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L340)

Get security resources

#### Returns

`Promise`\<[`SecurityResource`](../../securityResources/interfaces/SecurityResource.md)[]\>

***

### getSLAMetrics?

> `optional` **getSLAMetrics?**: () => `Promise`\<[`SLAMetrics`](../../businessImpact/interfaces/SLAMetrics.md)\>

Defined in: [types/cia-services.ts:345](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L345)

Get SLA metrics

#### Returns

`Promise`\<[`SLAMetrics`](../../businessImpact/interfaces/SLAMetrics.md)\>

***

### getCostEstimates?

> `optional` **getCostEstimates?**: () => `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [types/cia-services.ts:350](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L350)

Get cost estimates

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### getValueCreationMetrics?

> `optional` **getValueCreationMetrics?**: () => `Promise`\<`Record`\<`string`, `unknown`\>\>

Defined in: [types/cia-services.ts:355](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L355)

Get value creation metrics

#### Returns

`Promise`\<`Record`\<`string`, `unknown`\>\>

***

### getImplementationDetails?

> `optional` **getImplementationDetails?**: () => `Promise`\<[`TechnicalImplementationDetails`](TechnicalImplementationDetails.md)\>

Defined in: [types/cia-services.ts:360](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L360)

Get implementation details

#### Returns

`Promise`\<[`TechnicalImplementationDetails`](TechnicalImplementationDetails.md)\>

***

### getRemediationSteps?

> `optional` **getRemediationSteps?**: () => `Promise`\<`string`[]\>

Defined in: [types/cia-services.ts:365](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia-services.ts#L365)

Get remediation steps

#### Returns

`Promise`\<`string`[]\>
