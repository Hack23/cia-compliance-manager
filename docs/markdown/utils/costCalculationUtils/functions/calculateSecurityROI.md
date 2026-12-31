[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [utils/costCalculationUtils](../README.md) / calculateSecurityROI

# Function: calculateSecurityROI()

> **calculateSecurityROI**(`securityCost`, `riskReductionPercent`, `potentialLoss`, `timeframeYears?`): `object`

Defined in: [utils/costCalculationUtils.ts:171](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/utils/costCalculationUtils.ts#L171)

Calculate security ROI

ROI is undefined when there is no security investment to compare
against, so a non-positive `securityCost` throws rather than returning
`Infinity`. A payback period of `Infinity` means the investment never
pays back (no cost avoidance), which is a meaningful finite-timeframe
answer and is documented as such.

## Parameters

### securityCost

`number`

### riskReductionPercent

`number`

### potentialLoss

`number`

### timeframeYears?

`number` = `3`

## Returns

`object`

### roi

> **roi**: `number`

### roiPercentage

> **roiPercentage**: `string`

### paybackPeriodMonths

> **paybackPeriodMonths**: `number`

### costAvoidance

> **costAvoidance**: `number`

## Throws

For non-finite/negative inputs, a non-positive
  security cost, or a non-positive timeframe
