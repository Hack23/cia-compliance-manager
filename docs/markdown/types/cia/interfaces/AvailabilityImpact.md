[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/cia](../README.md) / AvailabilityImpact

# Interface: AvailabilityImpact

Defined in: [types/cia.ts:400](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L400)

Impact associated with the availability of the system

Describes the expected uptime and recovery characteristics
for the selected availability security level.

## Example

```typescript
const impact: AvailabilityImpact = {
  level: 'High',
  description: 'System must be available 99.9% of the time',
  uptime: '99.9%',
  recoveryTime: '< 1 hour'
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

### uptime

> **uptime**: `string`

Defined in: [types/cia.ts:402](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L402)

Expected uptime percentage (e.g., "99.9%", "99.99%")

***

### recoveryTime

> **recoveryTime**: `string`

Defined in: [types/cia.ts:405](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L405)

Maximum acceptable recovery time (e.g., "< 1 hour", "< 15 minutes")
