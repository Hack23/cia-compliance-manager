[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/cia](../README.md) / CIADetails

# Interface: CIADetails

Defined in: [types/cia.ts:570](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L570)

CIA details structure

Comprehensive information about a CIA component's configuration,
including technical details, business impact, and operational metrics.

## Example

```typescript
const details: CIADetails = {
  description: 'High availability configuration with redundancy',
  impact: 'Minimal downtime, fast recovery',
  technical: 'Multi-AZ deployment, auto-scaling, health checks',
  businessImpact: 'Protects revenue from service disruptions',
  uptime: '99.9%',
  mttr: '30 minutes',
  rto: '1 hour',
  rpo: '15 minutes',
  recommendations: ['Implement automated failover', 'Regular DR testing']
};
```

## Properties

### description?

> `optional` **description?**: `string`

Defined in: [types/cia.ts:572](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L572)

General description of the configuration

***

### impact?

> `optional` **impact?**: `string`

Defined in: [types/cia.ts:575](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L575)

Impact statement describing the effect of this configuration

***

### technical?

> `optional` **technical?**: `string`

Defined in: [types/cia.ts:578](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L578)

Technical implementation details

***

### businessImpact?

> `optional` **businessImpact?**: `string`

Defined in: [types/cia.ts:581](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L581)

Business impact and value proposition

***

### uptime?

> `optional` **uptime?**: `string`

Defined in: [types/cia.ts:584](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L584)

Expected uptime percentage

***

### mttr?

> `optional` **mttr?**: `string`

Defined in: [types/cia.ts:587](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L587)

Mean Time To Repair - average time to fix issues

***

### rto?

> `optional` **rto?**: `string`

Defined in: [types/cia.ts:590](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L590)

Recovery Time Objective - maximum acceptable downtime

***

### rpo?

> `optional` **rpo?**: `string`

Defined in: [types/cia.ts:593](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L593)

Recovery Point Objective - maximum acceptable data loss

***

### recommendations?

> `optional` **recommendations?**: `string`[]

Defined in: [types/cia.ts:596](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L596)

List of recommendations for improvement
