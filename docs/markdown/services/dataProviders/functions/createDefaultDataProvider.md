[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [services/dataProviders](../README.md) / createDefaultDataProvider

# Function: createDefaultDataProvider()

> **createDefaultDataProvider**(): [`CIADataProvider`](../../../types/cia-services/interfaces/CIADataProvider.md)

Defined in: [services/dataProviders.ts:12](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/services/dataProviders.ts#L12)

Creates the default data provider. CAPEX/OPEX derive from the canonical
BASE_IMPLEMENTATION_COSTS table (USD) in constants/costConstants, and ROI
estimates come from data/security/roiEstimatesData.

## Returns

[`CIADataProvider`](../../../types/cia-services/interfaces/CIADataProvider.md)

A CIADataProvider instance with default data
