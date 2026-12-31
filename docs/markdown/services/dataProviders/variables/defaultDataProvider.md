[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [services/dataProviders](../README.md) / defaultDataProvider

# Variable: defaultDataProvider

> `const` **defaultDataProvider**: [`CIADataProvider`](../../../types/cia-services/interfaces/CIADataProvider.md)

Defined in: [services/dataProviders.ts:217](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/services/dataProviders.ts#L217)

Shared default data provider instance. This is the single canonical
provider used by the factories and hooks so every consumer reads the
same cost/ROI model (BASE_IMPLEMENTATION_COSTS, USD) instead of building
divergent per-call providers.
