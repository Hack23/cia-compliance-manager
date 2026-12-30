[**CIA Compliance Manager — Markdown Documentation v1.1.177**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [utils/riskUtils](../README.md) / calculateRiskScore

# Function: calculateRiskScore()

> **calculateRiskScore**(`availabilityLevel`, `integrityLevel`, `confidentialityLevel`): `number`

Defined in: [utils/riskUtils.ts:218](https://github.com/Hack23/cia-compliance-manager/blob/7d3e0a8ac63002dcea9950eab939aefc2d769a01/src/utils/riskUtils.ts#L218)

Calculate the combined security score from the three security levels.

Despite the name, a higher score means stronger controls and lower risk.
Unknown levels count as "None".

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

`number`

Risk score (0-100)
