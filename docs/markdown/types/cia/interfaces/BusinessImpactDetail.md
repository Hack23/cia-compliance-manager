[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/cia](../README.md) / BusinessImpactDetail

# Interface: BusinessImpactDetail

Defined in: [types/cia.ts:283](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L283)

Business impact detail structure

Provides comprehensive information about the business impact of security incidents
across financial, operational, reputational, and regulatory dimensions.

## Example

```typescript
const impact: BusinessImpactDetail = {
  description: "Major service disruption affecting customer transactions",
  riskLevel: "High Risk",
  annualRevenueLoss: "$500,000 - $2,000,000",
  meanTimeToRecover: "4-8 hours",
  complianceViolations: ["PCI DSS", "SOC 2"],
  financial: {
    description: "Revenue loss from transaction downtime",
    impact: "High",
    annualLoss: "$1,000,000"
  }
};
```

## Properties

### description

> **description**: `string`

Defined in: [types/cia.ts:285](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L285)

Detailed description of the business impact

***

### riskLevel

> **riskLevel**: `string`

Defined in: [types/cia.ts:288](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L288)

Risk level classification (e.g., "Critical Risk", "High Risk", "Medium Risk")

***

### annualRevenueLoss?

> `optional` **annualRevenueLoss?**: `string`

Defined in: [types/cia.ts:291](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L291)

Estimated annual revenue loss range

***

### meanTimeToRecover?

> `optional` **meanTimeToRecover?**: `string`

Defined in: [types/cia.ts:294](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L294)

Mean time to recover from the incident

***

### complianceViolations?

> `optional` **complianceViolations?**: `string`[]

Defined in: [types/cia.ts:297](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L297)

List of compliance frameworks that would be violated

***

### financial?

> `optional` **financial?**: `object`

Defined in: [types/cia.ts:300](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L300)

Financial impact details

#### description

> **description**: `string`

Description of financial impact

#### impact

> **impact**: `string`

Impact severity level

#### annualLoss?

> `optional` **annualLoss?**: `string`

Estimated annual loss amount

***

### operational?

> `optional` **operational?**: `object`

Defined in: [types/cia.ts:310](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L310)

Operational impact details

#### description

> **description**: `string`

Description of operational impact

#### impact

> **impact**: `string`

Impact severity level

#### recoveryTime?

> `optional` **recoveryTime?**: `string`

Time required to recover operations

***

### reputational?

> `optional` **reputational?**: `object`

Defined in: [types/cia.ts:320](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L320)

Reputational impact details

#### description

> **description**: `string`

Description of reputational impact

#### impact

> **impact**: `string`

Impact severity level

***

### regulatory?

> `optional` **regulatory?**: `object`

Defined in: [types/cia.ts:328](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L328)

Regulatory impact details

#### description

> **description**: `string`

Description of regulatory impact

#### impact

> **impact**: `string`

Impact severity level

#### frameworks?

> `optional` **frameworks?**: `string`[]

List of affected regulatory frameworks

***

### summary?

> `optional` **summary?**: `string`

Defined in: [types/cia.ts:338](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L338)

Executive summary of the overall impact
