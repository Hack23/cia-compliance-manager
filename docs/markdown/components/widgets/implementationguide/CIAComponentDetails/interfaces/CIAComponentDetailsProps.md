[**CIA Compliance Manager — Markdown Documentation v1.1.175**](../../../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../../../modules.md) / [components/widgets/implementationguide/CIAComponentDetails](../README.md) / CIAComponentDetailsProps

# Interface: CIAComponentDetailsProps

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:20](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L20)

Props for CIAComponentDetails component

## Properties

### component

> **component**: [`CIAComponent`](../../../../../types/cia/type-aliases/CIAComponent.md)

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:21](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L21)

***

### level

> **level**: [`SecurityLevel`](../../../../../types/cia/type-aliases/SecurityLevel.md)

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:22](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L22)

***

### details

> **details**: `unknown`

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:23](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L23)

***

### testId

> **testId**: `string`

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:24](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L24)

***

### getTechnicalDescription

> **getTechnicalDescription**: (`component`, `level`) => `string`

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:25](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L25)

#### Parameters

##### component

[`CIAComponent`](../../../../../types/cia/type-aliases/CIAComponent.md)

##### level

[`SecurityLevel`](../../../../../types/cia/type-aliases/SecurityLevel.md)

#### Returns

`string`

***

### getTechnicalRequirements

> **getTechnicalRequirements**: (`component`, `level`) => `string`[]

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:26](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L26)

#### Parameters

##### component

[`CIAComponent`](../../../../../types/cia/type-aliases/CIAComponent.md)

##### level

[`SecurityLevel`](../../../../../types/cia/type-aliases/SecurityLevel.md)

#### Returns

`string`[]

***

### getTechnologies

> **getTechnologies**: (`component`, `level`) => `string`

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:27](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L27)

#### Parameters

##### component

[`CIAComponent`](../../../../../types/cia/type-aliases/CIAComponent.md)

##### level

[`SecurityLevel`](../../../../../types/cia/type-aliases/SecurityLevel.md)

#### Returns

`string`

***

### getConfigurations

> **getConfigurations**: (`component`, `level`) => `string`

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:28](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L28)

#### Parameters

##### component

[`CIAComponent`](../../../../../types/cia/type-aliases/CIAComponent.md)

##### level

[`SecurityLevel`](../../../../../types/cia/type-aliases/SecurityLevel.md)

#### Returns

`string`

***

### getExpertiseRequired

> **getExpertiseRequired**: (`component`, `level`) => `string`[]

Defined in: [components/widgets/implementationguide/CIAComponentDetails.tsx:29](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/widgets/implementationguide/CIAComponentDetails.tsx#L29)

#### Parameters

##### component

[`CIAComponent`](../../../../../types/cia/type-aliases/CIAComponent.md)

##### level

[`SecurityLevel`](../../../../../types/cia/type-aliases/SecurityLevel.md)

#### Returns

`string`[]
