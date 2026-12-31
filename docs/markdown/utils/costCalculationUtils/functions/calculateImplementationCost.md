[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [utils/costCalculationUtils](../README.md) / calculateImplementationCost

# Function: calculateImplementationCost()

> **calculateImplementationCost**(`securityLevel`, `orgSize?`, `industry?`): [`CostResult`](../interfaces/CostResult.md)

Defined in: [utils/costCalculationUtils.ts:92](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/utils/costCalculationUtils.ts#L92)

Calculate implementation cost based on security level

## Parameters

### securityLevel

`string`

Security level (canonical names, case-insensitive)

### orgSize?

[`OrganizationSize`](../type-aliases/OrganizationSize.md) = `"medium"`

Organization size multiplier key

### industry?

[`Industry`](../type-aliases/Industry.md) = `"general"`

Industry cost factor key

## Returns

[`CostResult`](../interfaces/CostResult.md)

CAPEX/OPEX in USD for a medium/general organization by default

## Throws

For unrecognised level, organization size, or industry
