[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [hooks/useCIAContentService](../README.md) / UseCIAContentServiceReturn

# Interface: UseCIAContentServiceReturn

Defined in: [hooks/useCIAContentService.ts:25](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useCIAContentService.ts#L25)

Return type for useCIAContentService hook

Provides access to the CIA content service along with loading
and error states for proper UI handling.

## Example

```tsx
const { ciaContentService, isLoading, error, refresh } = useCIAContentService();

if (isLoading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} onRetry={refresh} />;
if (!ciaContentService) return null;

// Use the service
const details = ciaContentService.getCIADetails('availability', 'High');
```

## Properties

### ciaContentService

> **ciaContentService**: [`CIAContentService`](../../../services/ciaContentService/classes/CIAContentService.md) \| `null`

Defined in: [hooks/useCIAContentService.ts:32](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useCIAContentService.ts#L32)

CIA content service instance

Null while loading or if initialization failed. Check isLoading
and error states before using.

***

### isLoading

> **isLoading**: `boolean`

Defined in: [hooks/useCIAContentService.ts:40](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useCIAContentService.ts#L40)

Loading state indicator

True during initial service initialization or when refresh() is called.
Use to show loading UI.

***

### error

> **error**: `Error` \| `null`

Defined in: [hooks/useCIAContentService.ts:48](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useCIAContentService.ts#L48)

Error object if initialization failed

Null if no error occurred. When present, ciaContentService will be null.
Use to show error UI and provide retry option.

***

### refresh

> **refresh**: () => `void`

Defined in: [hooks/useCIAContentService.ts:65](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useCIAContentService.ts#L65)

Function to retry service initialization

Call this to re-attempt service creation after an error,
or to refresh the service instance.

#### Returns

`void`

#### Example

```tsx
{error && (
  <button onClick={refresh}>
    Retry Loading
  </button>
)}
```
