[**CIA Compliance Manager — Markdown Documentation v1.1.176**](../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../modules.md) / [components](../README.md) / BusinessImpactSection

# Variable: BusinessImpactSection

> `const` **BusinessImpactSection**: `React.FC`\<[`BusinessImpactSectionProps`](../../types/componentPropExports/interfaces/BusinessImpactSectionProps.md)\>

Defined in: [components/common/BusinessImpactSection.tsx:51](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/components/common/BusinessImpactSection.tsx#L51)

Lists the business impact of one CIA component by category.

## Business Perspective

Shows how a security level affects finances, operations, reputation,
strategy, and regulatory standing, each with its own risk level. 💼

## Example

```tsx
<BusinessImpactSection impact={impact} component="availability" />
```
