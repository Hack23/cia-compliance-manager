[**CIA Compliance Manager — Markdown Documentation v1.1.176**](../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../modules.md) / [hooks](../README.md) / useWideWidget

# Function: useWideWidget()

> **useWideWidget**(`contentRef`, `minWidth`, `onWide`): `void`

Defined in: [hooks/useWideWidget.ts:15](https://github.com/Hack23/cia-compliance-manager/blob/e54e5adaedc9a20f23871c3755e331c7b3f804df/src/hooks/useWideWidget.ts#L15)

Call back when the widget around `contentRef` is at least `minWidth` wide.

Observes the scrolling widget body, the same box the container-query CSS
measures, and debounces resizes by 150ms. It never reports a widget becoming
narrow again, so callers can expand content without later collapsing it.

## Parameters

### contentRef

`RefObject`\<`HTMLElement` \| `null`\>

Element inside the widget

### minWidth

`number`

Width in pixels that counts as wide

### onWide

() => `void`

Called each time a resize ends at or above `minWidth`

## Returns

`void`
