[**CIA Compliance Manager — Markdown Documentation v1.1.179**](../../README.md)

***

[CIA Compliance Manager — Markdown Documentation](../../modules.md) / utils/costCalculationUtils

# utils/costCalculationUtils

Cost Calculation Utilities

This module provides business-oriented cost calculation functions for
security implementations across the CIA triad.

## Business Perspective

These utilities help organizations understand the financial implications
of different security level choices. They provide consistent cost models
that can be used for budgeting and ROI analysis. 💰

## Cost model (single source of truth)

All monetary values are in USD. The canonical per-level base costs live
in `BASE_IMPLEMENTATION_COSTS` in `../constants/costConstants`:

| Level    | CAPEX (USD) | OPEX (USD/year) |
|----------|-------------|-----------------|
| None     | 0           | 0               |
| Low      | 5,000       | 2,000           |
| Moderate | 15,000      | 5,000           |
| High     | 50,000      | 15,000          |
| Very High| 200,000     | 50,000          |

Every other cost figure in the codebase (CIADetails capex/opex in the
security data files, default data providers, factories) is derived from
that table. Invalid inputs throw `RangeError` instead of silently
falling back to a default level, size, or industry.

## Interfaces

- [CostResult](interfaces/CostResult.md)

## Type Aliases

- [OrganizationSize](type-aliases/OrganizationSize.md)
- [Industry](type-aliases/Industry.md)

## Functions

- [calculateImplementationCost](functions/calculateImplementationCost.md)
- [calculateTotalSecurityCost](functions/calculateTotalSecurityCost.md)
- [calculateSecurityROI](functions/calculateSecurityROI.md)
- [getRecommendedBudgetAllocation](functions/getRecommendedBudgetAllocation.md)
