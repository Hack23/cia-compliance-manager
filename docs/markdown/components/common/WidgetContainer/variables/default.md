[**CIA Compliance Manager — Markdown Documentation v1.1.175**](../../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../../modules.md) / [components/common/WidgetContainer](../README.md) / default

# Variable: default

> `const` **default**: `React.FC`\<[`WidgetContainerProps`](../interfaces/WidgetContainerProps.md)\>

Defined in: [components/common/WidgetContainer.tsx:38](https://github.com/Hack23/cia-compliance-manager/blob/bc027cbf03b7c4bdce030fe083ca41028f2e0abd/src/components/common/WidgetContainer.tsx#L38)

Container component for dashboard widgets

## Business Perspective

This component provides a consistent presentation for all security dashboard
widgets, with standardized loading, error states, and styling. Consistency
in presentation helps users navigate security information more effectively. 🎨

## Accessibility

Each widget is a landmark region named by its own `h2` title. The body is
focusable so keyboard users can scroll it when its content overflows.
