[**CIA Compliance Manager — Markdown Documentation v1.1.176**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/componentPropExports](../README.md) / WidgetErrorBoundaryProps

# Interface: WidgetErrorBoundaryProps

Defined in: [types/componentPropExports.ts:358](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/types/componentPropExports.ts#L358)

## Properties

### children

> **children**: `ReactNode`

Defined in: [types/componentPropExports.ts:362](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/types/componentPropExports.ts#L362)

Child components to wrap with error boundary

***

### fallback?

> `optional` **fallback?**: `ReactNode`

Defined in: [types/componentPropExports.ts:367](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/types/componentPropExports.ts#L367)

Optional custom fallback component to display on error

***

### onError?

> `optional` **onError?**: (`error`, `errorInfo`) => `void`

Defined in: [types/componentPropExports.ts:372](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/types/componentPropExports.ts#L372)

Optional callback when an error is caught

#### Parameters

##### error

`Error`

##### errorInfo

`ErrorInfo`

#### Returns

`void`

***

### widgetName?

> `optional` **widgetName?**: `string`

Defined in: [types/componentPropExports.ts:377](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/types/componentPropExports.ts#L377)

Optional widget name for error messages

***

### testId?

> `optional` **testId?**: `string`

Defined in: [types/componentPropExports.ts:382](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/types/componentPropExports.ts#L382)

Optional test ID for automated testing
