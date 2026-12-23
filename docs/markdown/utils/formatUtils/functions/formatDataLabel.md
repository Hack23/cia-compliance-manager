[**CIA Compliance Manager — Markdown Documentation v1.1.176**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [utils/formatUtils](../README.md) / formatDataLabel

# Function: formatDataLabel()

> **formatDataLabel**(`key`): `string`

Defined in: [utils/formatUtils.ts:413](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/utils/formatUtils.ts#L413)

Turn a data key such as "best_practices" into the label "Best practices".

## Parameters

### key

`string`

Key from a data set

## Returns

`string`

Label with spaces and a leading capital

## Example

```typescript
formatDataLabel("best_practices") // "Best practices"
```
