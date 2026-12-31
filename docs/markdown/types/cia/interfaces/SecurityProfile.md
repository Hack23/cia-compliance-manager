[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [types/cia](../README.md) / SecurityProfile

# Interface: SecurityProfile

Defined in: [types/cia.ts:357](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L357)

Security profile containing all security levels

Represents a complete security configuration for a system,
including individual CIA component levels and an overall security level.

## Example

```typescript
const profile: SecurityProfile = {
  availabilityLevel: 'High',
  integrityLevel: 'Very High',
  confidentialityLevel: 'High',
  securityLevel: 'Very High' // Calculated from highest component level
};
```

## Properties

### availabilityLevel

> **availabilityLevel**: [`SecurityLevel`](../type-aliases/SecurityLevel.md)

Defined in: [types/cia.ts:359](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L359)

Security level for system availability

***

### integrityLevel

> **integrityLevel**: [`SecurityLevel`](../type-aliases/SecurityLevel.md)

Defined in: [types/cia.ts:362](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L362)

Security level for data integrity

***

### confidentialityLevel

> **confidentialityLevel**: [`SecurityLevel`](../type-aliases/SecurityLevel.md)

Defined in: [types/cia.ts:365](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L365)

Security level for data confidentiality

***

### securityLevel

> **securityLevel**: [`SecurityLevel`](../type-aliases/SecurityLevel.md)

Defined in: [types/cia.ts:368](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/types/cia.ts#L368)

Overall security level (typically the highest of the three components)
