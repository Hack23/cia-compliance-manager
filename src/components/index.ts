/**
 * # Component Exports Module
 *
 * This module exports all components and their prop types used in the CIA Compliance Manager.
 *
 * ## Business Perspective
 * Components are the building blocks of the UI, providing security professionals
 * with intuitive interfaces for managing security compliance. 🎨
 *
 * ## Technical Perspective
 * Centralized component exports simplify imports and promote component reuse.
 *
 * @packageDocumentation
 */

export { default as BusinessImpactAnalysisWidget } from "./widgets/assessmentcenter/BusinessImpactAnalysisWidget";
export { default as SecurityLevelWidget } from "./widgets/assessmentcenter/SecurityLevelWidget";
export { default as SecuritySummaryWidget } from "./widgets/assessmentcenter/SecuritySummaryWidget";
export { default as ComplianceStatusWidget } from "./widgets/businessvalue/ComplianceStatusWidget";
export { default as CostEstimationWidget } from "./widgets/businessvalue/CostEstimationWidget";
export { default as ValueCreationWidget } from "./widgets/businessvalue/ValueCreationWidget";
export { default as AvailabilityImpactWidget } from "./widgets/impactanalysis/AvailabilityImpactWidget";
export { default as ConfidentialityImpactWidget } from "./widgets/impactanalysis/ConfidentialityImpactWidget";
export { default as IntegrityImpactWidget } from "./widgets/impactanalysis/IntegrityImpactWidget";
export { default as SecurityResourcesWidget } from "./widgets/implementationguide/SecurityResourcesWidget";
export { default as SecurityVisualizationWidget } from "./widgets/implementationguide/SecurityVisualizationWidget";
export { default as TechnicalDetailsWidget } from "./widgets/implementationguide/TechnicalDetailsWidget";

export { default as BusinessImpactSection } from "./common/BusinessImpactSection";
export { default as CIAComponentCard } from "./common/CIAComponentCard";
export { default as Disclosure } from "./common/Disclosure";
export { default as ErrorMessage } from "./common/ErrorMessage";
export { KeyValuePair } from "./common/KeyValuePair";
export { default as LoadingSkeleton } from "./common/LoadingSkeleton";
export { default as LoadingSpinner } from "./common/LoadingSpinner";
export { default as MetricCard } from "./common/MetricCard";
export { default as Pagination } from "./common/Pagination";
export { default as ProgressBar } from "./common/ProgressBar";
export { default as RiskLevelBadge } from "./common/RiskLevelBadge";
export { default as SecurityLevelBadge } from "./common/SecurityLevelBadge";
export { default as SecurityLevelControl } from "./common/SecurityLevelControl";
export { default as StatusBadge } from "./common/StatusBadge";
export { default as WidgetErrorBoundary } from "./common/WidgetErrorBoundary";
export { default as WidgetSection } from "./common/WidgetSection";

export { default as RadarChart } from "./charts/RadarChart";

export * from "./widgets";

export type {
  BusinessImpactSectionProps,
  BusinessRiskDisplayProps,
  CIAImpactCardProps,
  ErrorMessageProps,
  KeyValuePairProps,
  LoadingSkeletonProps,
  LoadingSpinnerProps,
  MetricCardProps,
  MetricsCardProps,
  RadarChartProps,
  RiskAssessmentProps,
  RiskLevelBadgeProps,
  SecurityLevelBadgeProps,
  SecurityRiskScoreProps,
  StatusBadgeProps,
  TabProps,
  ThemeToggleProps,
  TooltipProps,
  WidgetActionsProps,
  WidgetContainerProps,
  WidgetErrorBoundaryProps,
  WidgetHeaderProps,
  WidgetSectionProps,
} from "../types/componentPropExports";
