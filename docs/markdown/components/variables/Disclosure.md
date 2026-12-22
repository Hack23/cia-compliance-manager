[**CIA Compliance Manager — Markdown Documentation v1.1.175**](../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../modules.md) / [components](../README.md) / Disclosure

# Variable: Disclosure

> `const` **Disclosure**: `React.FC`\<`DisclosureProps`\>

Defined in: [components/common/Disclosure.tsx:42](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/common/Disclosure.tsx#L42)

Expandable section following the WAI-ARIA disclosure pattern.

Uses a native button, so Enter and Space work without custom key handling.

## Example

```tsx
<Disclosure title="Advanced details" icon="🛠️">
  <p>Hidden until expanded</p>
</Disclosure>
```
