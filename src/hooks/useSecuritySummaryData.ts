import { useMemo } from "react";
import { SecurityLevel } from "../types/cia";
import type { ComplianceService } from "../types/cia-services";
import { ComplianceStatusType } from "../types/compliance";
import { calculateROIEstimate } from "../utils/businessValueUtils";
import { calculateTotalSecurityCost } from "../utils/costCalculationUtils";
import {
  calculateRiskScore,
  getImplementationComplexity,
  getOverallRiskLevel,
} from "../utils/riskUtils";
import {
  calculateOverallSecurityLevel,
  getSecurityLevelDescription,
} from "../utils/securityLevelUtils";
import { getStatusVariant } from "../utils/statusUtils";
import { hasMethod, isNullish } from "../utils/typeGuards";

/**
 * Custom hook for SecuritySummaryWidget data calculations
 * Extracts all data transformation logic for better testability and reusability
 *
 * @param availabilityLevel - Selected availability security level
 * @param integrityLevel - Selected integrity security level  
 * @param confidentialityLevel - Selected confidentiality security level
 * @param ciaContentService - CIA content service instance
 * @param complianceService - Compliance service instance
 * @returns Computed security summary data and helper functions
 */
export function useSecuritySummaryData(
  availabilityLevel: SecurityLevel,
  integrityLevel: SecurityLevel,
  confidentialityLevel: SecurityLevel,
  ciaContentService: unknown,
  complianceService: unknown
) {
  const overallSecurityLevel = useMemo(
    () =>
      calculateOverallSecurityLevel(
        availabilityLevel,
        integrityLevel,
        confidentialityLevel
      ),
    [availabilityLevel, integrityLevel, confidentialityLevel]
  );

  const securityLevelDescription = useMemo(
    () => getSecurityLevelDescription(overallSecurityLevel),
    [overallSecurityLevel]
  );

  const securityScore = calculateRiskScore(
    availabilityLevel,
    integrityLevel,
    confidentialityLevel
  );

  const riskLevel = useMemo(
    () =>
      getOverallRiskLevel(
        availabilityLevel,
        integrityLevel,
        confidentialityLevel
      ),
    [availabilityLevel, integrityLevel, confidentialityLevel]
  );

  const securityClassification = useMemo((): string => {
    if (!isNullish(ciaContentService)) {
      try {
        if (hasMethod(ciaContentService, "getSecurityClassification")) {
          const classification =
            ciaContentService.getSecurityClassification(overallSecurityLevel);
          if (!isNullish(classification)) return classification as string;
        }
      } catch (err) {
        console.error("Error fetching security classification:", err);
      }
    }

    switch (overallSecurityLevel) {
      case "None":
        return "Minimal Security";
      case "Low":
        return "Basic Security";
      case "Moderate":
        return "Standard Security";
      case "High":
        return "Enhanced Security";
      case "Very High":
        return "Maximum Security";
      default:
        return "Unknown Security Level";
    }
  }, [ciaContentService, overallSecurityLevel]);

  const implementationComplexity = useMemo((): string => {
    if (
      !isNullish(ciaContentService) &&
      hasMethod(ciaContentService, "getImplementationComplexity")
    ) {
      try {
        const complexity = ciaContentService.getImplementationComplexity(
          availabilityLevel,
          integrityLevel,
          confidentialityLevel
        );
        if (!isNullish(complexity)) return complexity as string;
      } catch (err) {
        console.error("Error fetching implementation complexity:", err);
      }
    }

    return getImplementationComplexity(
      availabilityLevel,
      integrityLevel,
      confidentialityLevel
    );
  }, [
    ciaContentService,
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
  ]);

  const complianceStatus = useMemo((): ComplianceStatusType | null => {
    try {
      if (isNullish(complianceService)) return null;

      const status = (complianceService as ComplianceService).getComplianceStatus?.(
        availabilityLevel,
        integrityLevel,
        confidentialityLevel
      );

      if (status) {
        return {
          ...status,
          compliantFrameworks: status.compliantFrameworks || [],
          partiallyCompliantFrameworks:
            status.partiallyCompliantFrameworks || [],
          nonCompliantFrameworks: status.nonCompliantFrameworks || [],
        };
      }

      return null;
    } catch (err) {
      console.error("Error fetching compliance status:", err);
      return null;
    }
  }, [
    complianceService,
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
  ]);

  const businessMaturityLevel = useMemo(() => {
    if (securityScore >= 80) return "Strategic";
    if (securityScore >= 60) return "Advanced";
    if (securityScore >= 40) return "Standard";
    return "Basic";
  }, [securityScore]);

  const costDetails = useMemo(() => {
    return calculateTotalSecurityCost(
      availabilityLevel,
      integrityLevel,
      confidentialityLevel,
      "medium",
      "general"
    );
  }, [availabilityLevel, integrityLevel, confidentialityLevel]);

  const implementationTime = useMemo((): string => {
    try {
      if (
        !isNullish(ciaContentService) &&
        hasMethod(ciaContentService, "getTotalImplementationTime")
      ) {
        const time = ciaContentService.getTotalImplementationTime(
          availabilityLevel,
          integrityLevel,
          confidentialityLevel
        );
        if (!isNullish(time)) return time as string;
      }
    } catch (err) {
      console.error("Error fetching implementation time:", err);
    }

    if (securityScore >= 80) return "3-6 months";
    if (securityScore >= 60) return "2-4 months";
    if (securityScore >= 40) return "1-2 months";
    return "2-4 weeks";
  }, [ciaContentService, securityScore, availabilityLevel, integrityLevel, confidentialityLevel]);

  const requiredResources = useMemo((): string => {
    try {
      if (
        !isNullish(ciaContentService) &&
        hasMethod(ciaContentService, "getRequiredExpertise")
      ) {
        const resources = ciaContentService.getRequiredExpertise(
          availabilityLevel,
          integrityLevel,
          confidentialityLevel
        );
        if (!isNullish(resources)) return resources as string;
      }
    } catch (err) {
      console.error("Error fetching resource requirements:", err);
    }

    if (securityScore >= 80) return "Specialized Team";
    if (securityScore >= 60) return "Dedicated Team";
    if (securityScore >= 40) return "Small Team";
    return "Individual Effort";
  }, [ciaContentService, securityScore, availabilityLevel, integrityLevel, confidentialityLevel]);

  const roiEstimate = useMemo(() => {
    try {
      const estimate = calculateROIEstimate(
        availabilityLevel,
        integrityLevel,
        confidentialityLevel
      );
      return estimate.value ?? "N/A";
    } catch (err) {
      console.error("Error calculating ROI estimate:", err);
      return "N/A";
    }
  }, [availabilityLevel, integrityLevel, confidentialityLevel]);

  return {
    overallSecurityLevel,
    securityLevelDescription,
    securityScore,
    riskLevel,
    securityClassification,
    implementationComplexity,
    complianceStatus,
    businessMaturityLevel,
    costDetails,
    implementationTime,
    requiredResources,
    roiEstimate,
    getStatusVariant,
  };
}
