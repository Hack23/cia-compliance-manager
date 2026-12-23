[**CIA Compliance Manager — Markdown Documentation v1.1.176**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [utils/riskUtils](../README.md) / getOverallRiskLevel

# Function: getOverallRiskLevel()

> **getOverallRiskLevel**(`availabilityLevel`, `integrityLevel`, `confidentialityLevel`): `string`

Defined in: [utils/riskUtils.ts:99](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/utils/riskUtils.ts#L99)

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
