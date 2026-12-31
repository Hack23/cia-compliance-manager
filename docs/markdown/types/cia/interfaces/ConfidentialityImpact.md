[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/cia](../README.md) / ConfidentialityImpact

# Interface: ConfidentialityImpact

Defined in: [types/cia.ts:448](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L448)

Impact associated with the confidentiality of the system

Describes data classification and access control requirements
for the selected confidentiality security level.

## Example

```typescript
const impact: ConfidentialityImpact = {
  level: 'High',
  description: 'Data must be encrypted and access strictly controlled',
  dataClassification: 'Confidential - Restricted Access',
  accessControls: 'Multi-factor authentication, role-based access, encryption at rest and in transit'
};
```

## Extends

- [`BaseImpact`](BaseImpact.md)

## Properties

### level

> **level**: [`SecurityLevel`](../type-aliases/SecurityLevel.md)

Defined in: [types/cia.ts:378](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L378)

Security level associated with this impact

#### Inherited from

[`BaseImpact`](BaseImpact.md).[`level`](BaseImpact.md#level)

***

### description

> **description**: `string`

Defined in: [types/cia.ts:381](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L381)

Human-readable description of the impact

#### Inherited from

[`BaseImpact`](BaseImpact.md).[`description`](BaseImpact.md#description)

***

### dataClassification

> **dataClassification**: `string`

Defined in: [types/cia.ts:450](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L450)

Data classification level (e.g., "Public", "Internal", "Confidential", "Restricted")

***

### accessControls

> **accessControls**: `string`

Defined in: [types/cia.ts:453](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L453)

Access control mechanisms required (e.g., "MFA", "RBAC", "encryption")
