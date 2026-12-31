[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [hooks/useSecurityLevelState](../README.md) / UseSecurityLevelStateReturn

# Interface: UseSecurityLevelStateReturn

Defined in: [hooks/useSecurityLevelState.ts:23](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useSecurityLevelState.ts#L23)

Return type for useSecurityLevelState hook

## Properties

### levels

> **levels**: [`SecurityLevelState`](SecurityLevelState.md)

Defined in: [hooks/useSecurityLevelState.ts:25](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useSecurityLevelState.ts#L25)

Current security levels for all components

***

### setLevel

> **setLevel**: (`component`, `level`) => `void`

Defined in: [hooks/useSecurityLevelState.ts:28](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useSecurityLevelState.ts#L28)

Updates security level for a specific component

#### Parameters

##### component

[`CIAComponent`](../../../types/cia/type-aliases/CIAComponent.md)

##### level

[`SecurityLevel`](../../../types/cia/type-aliases/SecurityLevel.md)

#### Returns

`void`

***

### setLevels

> **setLevels**: (`next`) => `void`

Defined in: [hooks/useSecurityLevelState.ts:35](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useSecurityLevelState.ts#L35)

Replaces all security levels at once (e.g. when adopting values
persisted or changed in another browser tab).

#### Parameters

##### next

[`SecurityLevelState`](SecurityLevelState.md)

#### Returns

`void`

#### Throws

If any value is not a recognised security level

***

### resetLevels

> **resetLevels**: (`defaultLevel?`) => `void`

Defined in: [hooks/useSecurityLevelState.ts:38](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useSecurityLevelState.ts#L38)

Resets all security levels to default

#### Parameters

##### defaultLevel?

[`SecurityLevel`](../../../types/cia/type-aliases/SecurityLevel.md)

#### Returns

`void`

***

### getLevel

> **getLevel**: (`component`) => [`SecurityLevel`](../../../types/cia/type-aliases/SecurityLevel.md)

Defined in: [hooks/useSecurityLevelState.ts:41](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/hooks/useSecurityLevelState.ts#L41)

Gets security level for a specific component

#### Parameters

##### component

[`CIAComponent`](../../../types/cia/type-aliases/CIAComponent.md)

#### Returns

[`SecurityLevel`](../../../types/cia/type-aliases/SecurityLevel.md)
