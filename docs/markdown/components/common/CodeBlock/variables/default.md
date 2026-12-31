[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../../modules.md) / [components/common/CodeBlock](../README.md) / default

# Variable: default

> `const` **default**: `React.FC`\<[`CodeBlockProps`](../../../../types/componentPropExports/interfaces/CodeBlockProps.md)\>

Defined in: [components/common/CodeBlock.tsx:137](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/components/common/CodeBlock.tsx#L137)

CodeBlock component - displays code with optional syntax highlighting and copy functionality

## Business Perspective

Provides clear, readable code examples to technical teams implementing
security controls, improving comprehension and reducing implementation errors.
Critical for effective knowledge transfer and documentation. 📝

## Technical Perspective

This component provides theme-aware code display without external dependencies.
It uses simple regex-based syntax highlighting for common languages (TypeScript,
JavaScript, Python, Bash). Supports copy-to-clipboard functionality and optional
line numbers.

**Security Note**: The 'code' prop is rendered as React text nodes (never as
HTML), so arbitrary code content is safe to display: markup in the input is
shown literally instead of being interpreted.

## Component

## Example

```tsx
<CodeBlock
  language="typescript"
  code={`const hello = "world";\nconsole.log(hello);`}
  showLineNumbers={true}
  copyable={true}
/>
```
