[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../modules.md) / [components](../README.md) / Disclosure

# Variable: Disclosure

> `const` **Disclosure**: `React.FC`\<`DisclosureProps`\>

Defined in: [components/common/Disclosure.tsx:42](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/components/common/Disclosure.tsx#L42)

Expandable section following the WAI-ARIA disclosure pattern.

Uses a native button, so Enter and Space work without custom key handling.

## Example

```tsx
<Disclosure title="Advanced details" icon="🛠️">
  <p>Hidden until expanded</p>
</Disclosure>
```
