[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../../modules.md) / [services/securityMetricsService](../README.md) / createSecurityMetricsService

# Function: createSecurityMetricsService()

> **createSecurityMetricsService**(`dataProvider?`): [`SecurityMetricsService`](../classes/SecurityMetricsService.md)

Defined in: [services/securityMetricsService.ts:1129](https://github.com/Hack23/cia-compliance-manager/blob/04eeb4802f01627d082c88d798e95cf11cc6b4ef/src/services/securityMetricsService.ts#L1129)

Create a security metrics service instance.

Defaults to the shared canonical data provider
(see services/dataProviders) so every consumer reads the same
cost/ROI model.

## Parameters

### dataProvider?

[`CIADataProvider`](../../../types/cia-services/interfaces/CIADataProvider.md) = `defaultDataProvider`

## Returns

[`SecurityMetricsService`](../classes/SecurityMetricsService.md)
