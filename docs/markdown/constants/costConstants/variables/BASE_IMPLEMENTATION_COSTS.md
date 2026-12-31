[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [constants/costConstants](../README.md) / BASE\_IMPLEMENTATION\_COSTS

# Variable: BASE\_IMPLEMENTATION\_COSTS

> `const` **BASE\_IMPLEMENTATION\_COSTS**: `object`

Defined in: [constants/costConstants.ts:52](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/constants/costConstants.ts#L52)

Canonical base implementation costs (in USD) for each security level.

This table is the single cost model for the whole codebase: the cost
calculation utilities in utils/costCalculationUtils and every
CIADetails.capex/opex value in the data providers derive from it.

## Type Declaration

### None

> **None**: `object`

#### None.capex

> **capex**: `number` = `0`

#### None.opex

> **opex**: `number` = `0`

#### None.fte

> **fte**: `number` = `0`

### Low

> **Low**: `object`

#### Low.capex

> **capex**: `number` = `5000`

#### Low.opex

> **opex**: `number` = `2000`

#### Low.fte

> **fte**: `number` = `0.25`

### Moderate

> **Moderate**: `object`

#### Moderate.capex

> **capex**: `number` = `15000`

#### Moderate.opex

> **opex**: `number` = `5000`

#### Moderate.fte

> **fte**: `number` = `1`

### High

> **High**: `object`

#### High.capex

> **capex**: `number` = `50000`

#### High.opex

> **opex**: `number` = `15000`

#### High.fte

> **fte**: `number` = `2`

### Very High

> **Very High**: `object`

#### Very High.capex

> **capex**: `number` = `200000`

#### Very High.opex

> **opex**: `number` = `50000`

#### Very High.fte

> **fte**: `number` = `4`
