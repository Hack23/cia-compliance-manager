[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [utils/riskUtils](../README.md) / getOverallRiskLevel

# Function: getOverallRiskLevel()

> **getOverallRiskLevel**(`availabilityLevel`, `integrityLevel`, `confidentialityLevel`): `string`

Defined in: [utils/riskUtils.ts:100](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/utils/riskUtils.ts#L100)

Derive one overall risk level for a CIA configuration.

Every widget that shows an overall risk must use this function, so the same
selection never produces contradicting risk labels on the dashboard.

## Parameters

### availabilityLevel

[`SecurityLevel`](../../../types/cia/type-aliases/SecurityLevel.md)

Availability security level

### integrityLevel

[`SecurityLevel`](../../../types/cia/type-aliases/SecurityLevel.md)

Integrity security level

### confidentialityLevel

[`SecurityLevel`](../../../types/cia/type-aliases/SecurityLevel.md)

Confidentiality security level

## Returns

`string`

Risk level of the averaged security level, e.g. "Medium Risk"

## Example

```typescript
getOverallRiskLevel("Moderate", "Moderate", "Moderate"); // "Medium Risk"
getOverallRiskLevel("None", "None", "None");             // "Critical Risk"
```
