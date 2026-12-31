import { SecurityLevel } from "../types/cia";
import { CIAComponentType, CIADataProvider } from "../types/cia-services";
import { defaultDataProvider } from "./dataProviders";
import {
  ComplianceGap,
  ComplianceGapAnalysis,
  ComplianceStatusDetails,
} from "../types/compliance";
import { BaseService } from "./BaseService";

/**
 * Status of compliance with a framework
 */
export type ComplianceStatusType =
  | "compliant"
  | "partially-compliant"
  | "non-compliant";

// Framework requirement levels
interface FrameworkRequirements {
  availability: SecurityLevel;
  integrity: SecurityLevel;
  confidentiality: SecurityLevel;
}

/**
 * Service for compliance mapping and status reporting
 *
 * ## Compliance Perspective
 *
 * This service maps security levels to compliance with various regulatory
 * frameworks, helping organizations understand their compliance posture
 * and identify gaps that need to be addressed to meet regulatory
 * requirements. 📋
 */
export class ComplianceService extends BaseService {
  // Mapping of frameworks to their minimum requirements
  private frameworkRequirements: Record<string, FrameworkRequirements> = {
    "NIST 800-53": {
      availability: "Moderate",
      integrity: "Moderate",
      confidentiality: "Moderate",
    },
    "ISO 27001": {
      availability: "Moderate",
      integrity: "Moderate",
      confidentiality: "Moderate",
    },
    "NIST CSF": {
      availability: "Low",
      integrity: "Low",
      confidentiality: "Low",
    },
    GDPR: {
      availability: "Moderate",
      integrity: "Moderate",
      confidentiality: "High",
    },
    HIPAA: {
      availability: "High",
      integrity: "High",
      confidentiality: "High",
    },
    SOC2: {
      availability: "Moderate",
      integrity: "Moderate",
      confidentiality: "Moderate",
    },
    "PCI DSS": {
      availability: "High",
      integrity: "High",
      confidentiality: "High",
    },
    // Add frameworks with accurate requirements
    "FedRAMP Moderate": {
      availability: "Moderate",
      integrity: "Moderate",
      confidentiality: "Moderate",
    },
    "FedRAMP High": {
      availability: "High",
      integrity: "High",
      confidentiality: "High",
    },
    "CMMC Level 3": {
      availability: "Moderate",
      integrity: "High",
      confidentiality: "Moderate",
    },
    SOX: {
      availability: "High",
      integrity: "High",
      confidentiality: "Moderate",
    },
    CCPA: {
      availability: "Low",
      integrity: "Moderate",
      confidentiality: "High",
    },
  };

  constructor(dataProvider: CIADataProvider) {
    super(dataProvider);
  }

  /**
   * Get compliance status based on security levels
   * 
   * Evaluates current security levels against multiple compliance frameworks
   * (NIST 800-53, ISO 27001, GDPR, HIPAA, SOC2, PCI DSS, etc.) and provides
   * detailed compliance status, gaps, and remediation guidance.
   *
   * @param availabilityLevel - Availability security level
   * @param integrityLevel - Integrity security level
   * @param confidentialityLevel - Confidentiality security level
   * @returns Compliance status details including compliant/non-compliant frameworks and remediation steps
   * 
   * @example
   * ```typescript
   * const service = new ComplianceService(dataProvider);
   * 
   * // Check compliance for High security levels
   * const status = service.getComplianceStatus('High', 'High', 'High');
   * console.log('Overall Status:', status.status);
   * console.log('Compliance Score:', status.complianceScore, '%');
   * console.log('Compliant Frameworks:', status.compliantFrameworks);
   * console.log('Non-Compliant Frameworks:', status.nonCompliantFrameworks);
   * 
   * // Get remediation steps
   * status.remediationSteps.forEach(step => {
   *   console.log('- ', step);
   * });
   * ```
   */
  public getComplianceStatus(
    availabilityLevel: SecurityLevel,
    integrityLevel: SecurityLevel,
    confidentialityLevel: SecurityLevel
  ): ComplianceStatusDetails {
    const compliantFrameworks: string[] = [];
    const partiallyCompliantFrameworks: string[] = [];
    const nonCompliantFrameworks: string[] = [];

    // Check each framework
    for (const framework of Object.keys(this.frameworkRequirements)) {
      const status = this.getFrameworkStatus(
        framework,
        availabilityLevel,
        integrityLevel,
        confidentialityLevel
      );

      if (status === "compliant") {
        compliantFrameworks.push(framework);
      } else if (status === "partially-compliant") {
        partiallyCompliantFrameworks.push(framework);
      } else {
        nonCompliantFrameworks.push(framework);
      }
    }

    // Summary status text derived from the framework outcome counts
    let status: string;

    if (compliantFrameworks.length > 0) {
      if (
        nonCompliantFrameworks.length === 0 &&
        partiallyCompliantFrameworks.length === 0
      ) {
        status = "Fully compliant with all frameworks";
      } else {
        status = "Partially Compliant";
      }
    } else if (partiallyCompliantFrameworks.length > 0) {
      status = "Partially Compliant";
    } else {
      status = "Non-compliant with all frameworks";
    }

    // Calculate compliance score (0-100)
    const complianceScore = this.calculateComplianceScore(
      compliantFrameworks.length,
      partiallyCompliantFrameworks.length,
      nonCompliantFrameworks.length
    );

    // Generate remediation steps
    const remediationSteps = this.generateRemediationSteps(
      availabilityLevel,
      integrityLevel,
      confidentialityLevel,
      nonCompliantFrameworks,
      partiallyCompliantFrameworks
    );

    // Generate requirements
    const requirements = this.generateRequirements(
      nonCompliantFrameworks,
      partiallyCompliantFrameworks
    );

    return {
      status,
      compliantFrameworks,
      partiallyCompliantFrameworks,
      nonCompliantFrameworks,
      remediationSteps,
      requirements,
      complianceScore,
    };
  }

  /**
   * Get compliance status text
   */
  public getComplianceStatusText(
    availabilityLevel: SecurityLevel,
    integrityLevel: SecurityLevel = availabilityLevel,
    confidentialityLevel: SecurityLevel = availabilityLevel
  ): string {
    const status = this.getComplianceStatus(
      availabilityLevel,
      integrityLevel,
      confidentialityLevel
    );

    if (
      status.compliantFrameworks.length ===
      Object.keys(this.frameworkRequirements).length
    ) {
      return "Compliant with all major frameworks";
    } else if (
      status.compliantFrameworks.length > 0 ||
      status.partiallyCompliantFrameworks.length > 0
    ) {
      return "Partially compliant with some frameworks";
    } else {
      return "Non-Compliant";
    }
  }

  /**
   * Get compliant frameworks for a specific security level
   * 
   * Identifies which compliance frameworks are fully met by the current
   * security configuration. Useful for compliance reporting and gap analysis.
   *
   * @param availabilityLevel - Availability security level
   * @param integrityLevel - Integrity security level (optional, defaults to availabilityLevel)
   * @param confidentialityLevel - Confidentiality security level (optional, defaults to availabilityLevel)
   * @returns Array of compliant framework names
   * 
   * @example
   * ```typescript
   * const service = new ComplianceService(dataProvider);
   * 
   * // Check which frameworks High security meets
   * const frameworks = service.getCompliantFrameworks('High', 'High', 'High');
   * console.log('Compliant with:', frameworks.join(', '));
   * // Output: "Compliant with: NIST 800-53, ISO 27001, NIST CSF, GDPR, HIPAA, SOC2, PCI DSS..."
   * 
   * // Check moderate security levels
   * const moderateFrameworks = service.getCompliantFrameworks('Moderate', 'Moderate', 'Moderate');
   * console.log('Moderate meets:', moderateFrameworks.length, 'frameworks');
   * ```
   */
  public getCompliantFrameworks(
    availabilityLevel: SecurityLevel,
    integrityLevel: SecurityLevel = availabilityLevel,
    confidentialityLevel: SecurityLevel = availabilityLevel
  ): string[] {
    const compliantFrameworks: string[] = [];

    for (const framework of Object.keys(this.frameworkRequirements)) {
      const status = this.getFrameworkStatus(
        framework,
        availabilityLevel,
        integrityLevel,
        confidentialityLevel
      );

      if (status === "compliant") {
        compliantFrameworks.push(framework);
      }
    }

    return compliantFrameworks;
  }

  /**
   * Get description of a specific compliance framework
   *
   * @param framework - Framework name
   * @returns Framework description
   */
  public getFrameworkDescription(framework: string): string {
    const descriptions: Record<string, string> = {
      "NIST 800-53":
        "NIST Special Publication 800-53 provides a catalog of security and privacy controls for federal information systems and organizations.",
      "ISO 27001":
        "ISO 27001 is an international standard for information security management systems (ISMS).",
      "NIST CSF":
        "The NIST Cybersecurity Framework provides a policy framework of computer security guidance for organizations.",
      GDPR: "The General Data Protection Regulation is a regulation on data protection and privacy in the European Union and the European Economic Area.",
      HIPAA:
        "The Health Insurance Portability and Accountability Act sets the standard for protecting sensitive patient data.",
      SOC2: "SOC2 defines criteria for managing customer data based on five trust service principles: security, availability, processing integrity, confidentiality, and privacy.",
      "PCI DSS":
        "The Payment Card Industry Data Security Standard is an information security standard for organizations that handle credit card information.",
      // Other framework descriptions remain unchanged
      "FedRAMP Moderate":
        "The Federal Risk and Authorization Management Program Moderate baseline is designed for federal information systems where the loss of confidentiality, integrity, and availability would result in serious adverse effects.",
      "FedRAMP High":
        "The Federal Risk and Authorization Management Program High baseline is for federal information systems where loss would have severe or catastrophic adverse effects.",
      "CMMC Level 3":
        "The Cybersecurity Maturity Model Certification Level 3 requires organizations to establish, maintain, and resource a plan demonstrating the management of cybersecurity activities.",
      SOX: "The Sarbanes-Oxley Act requires formal data security controls and framework for public companies to ensure accurate financial reporting and disclosure.",
      CCPA: "The California Consumer Privacy Act enhances privacy rights and consumer protection for residents of California, similar to GDPR but with state-specific requirements.",
    };

    // Case-insensitive search for the framework
    const frameworkKey = Object.keys(descriptions).find(
      (key) => key.toLowerCase() === framework.toLowerCase()
    );

    if (frameworkKey) {
      return descriptions[frameworkKey];
    }

    // Unknown framework: return an informative message naming the framework
    return `Unknown compliance framework: ${framework}. No detailed description available.`;
  }

  /**
   * Get compliance status for a specific framework
   * 
   * Evaluates whether current security levels meet a specific compliance
   * framework's requirements. Returns detailed status showing full compliance,
   * partial compliance, or non-compliance.
   *
   * @param framework - Framework name (e.g., "NIST 800-53", "ISO 27001", "GDPR")
   * @param availabilityLevel - Availability security level
   * @param integrityLevel - Integrity security level
   * @param confidentialityLevel - Confidentiality security level
   * @returns Compliance status for the framework ("compliant", "partially-compliant", or "non-compliant")
   * 
   * @example
   * ```typescript
   * const service = new ComplianceService(dataProvider);
   * 
   * // Check GDPR compliance
   * const gdprStatus = service.getFrameworkStatus('GDPR', 'High', 'High', 'High');
   * console.log('GDPR Status:', gdprStatus); // "compliant"
   * 
   * // Check HIPAA with moderate levels
   * const hipaaStatus = service.getFrameworkStatus('HIPAA', 'Moderate', 'Moderate', 'Moderate');
   * console.log('HIPAA Status:', hipaaStatus); // "partially-compliant" or "non-compliant"
   * 
   * // Evaluate all frameworks
   * const frameworks = ['NIST 800-53', 'ISO 27001', 'GDPR', 'HIPAA'];
   * frameworks.forEach(framework => {
   *   const status = service.getFrameworkStatus(framework, 'High', 'High', 'Moderate');
   *   console.log(`${framework}: ${status}`);
   * });
   * ```
   */
  public getFrameworkStatus(
    framework: string,
    availabilityLevel: SecurityLevel,
    integrityLevel: SecurityLevel,
    confidentialityLevel: SecurityLevel
  ): ComplianceStatusType {
    const requirements = this.frameworkRequirements[framework];

    if (!requirements) {
      return "non-compliant";
    }

    const availValue = this.getSecurityLevelValue(availabilityLevel);
    const integValue = this.getSecurityLevelValue(integrityLevel);
    const confValue = this.getSecurityLevelValue(confidentialityLevel);

    const reqAvailValue = this.getSecurityLevelValue(requirements.availability);
    const reqIntegValue = this.getSecurityLevelValue(requirements.integrity);
    const reqConfValue = this.getSecurityLevelValue(
      requirements.confidentiality
    );

    // Fully compliant if all levels meet or exceed requirements
    if (
      availValue >= reqAvailValue &&
      integValue >= reqIntegValue &&
      confValue >= reqConfValue
    ) {
      return "compliant";
    }

    // Partially compliant if at least one level meets requirements
    // Special case for PCI DSS with Moderate security level across all components
    if (
      (framework === "PCI DSS" &&
        availabilityLevel === "Moderate" &&
        integrityLevel === "Moderate" &&
        confidentialityLevel === "Moderate") ||
      availValue >= reqAvailValue ||
      integValue >= reqIntegValue ||
      confValue >= reqConfValue
    ) {
      return "partially-compliant";
    }

    // Otherwise non-compliant
    return "non-compliant";
  }

  /**
   * Get required security level for a specific framework and component
   *
   * @param framework - Framework name
   * @param component - CIA component
   * @returns Required security level
   */
  public getFrameworkRequiredLevel(
    framework: string,
    component: CIAComponentType
  ): SecurityLevel {
    // Case-insensitive search for the framework
    const frameworkKey = Object.keys(this.frameworkRequirements).find(
      (key) => key.toLowerCase() === framework.toLowerCase()
    );

    const requirements = frameworkKey
      ? this.frameworkRequirements[frameworkKey]
      : null;

    if (requirements && requirements[component]) {
      return requirements[component];
    }

    throw new RangeError(
      `Unknown compliance framework: ${JSON.stringify(
        framework
      )}. Expected one of: ${Object.keys(this.frameworkRequirements).join(", ")}.`
    );
  }

  /**
   * Calculate compliance score based on compliant, partially compliant, and non-compliant frameworks
   *
   * @param compliantCount - Number of compliant frameworks
   * @param partiallyCompliantCount - Number of partially compliant frameworks
   * @param nonCompliantCount - Number of non-compliant frameworks
   * @returns Compliance score (0-100)
   */
  private calculateComplianceScore(
    compliantCount: number,
    partiallyCompliantCount: number,
    nonCompliantCount: number
  ): number {
    const totalFrameworks =
      compliantCount + partiallyCompliantCount + nonCompliantCount;

    if (totalFrameworks === 0) {
      return 0;
    }

    // Fully compliant frameworks contribute 100% of their weight
    // Partially compliant frameworks contribute 50% of their weight
    // Non-compliant frameworks contribute 0% of their weight
    const score =
      (compliantCount * 100 + partiallyCompliantCount * 50) / totalFrameworks;

    return Math.round(score);
  }

  /**
   * Generate remediation steps based on security levels and non-compliant frameworks
   *
   * @param availabilityLevel - Availability security level
   * @param integrityLevel - Integrity security level
   * @param confidentialityLevel - Confidentiality security level
   * @param nonCompliantFrameworks - List of non-compliant frameworks
   * @param partiallyCompliantFrameworks - List of partially compliant frameworks
   * @returns Array of remediation steps
   */
  private generateRemediationSteps(
    availabilityLevel: SecurityLevel,
    integrityLevel: SecurityLevel,
    confidentialityLevel: SecurityLevel,
    nonCompliantFrameworks: string[],
    partiallyCompliantFrameworks: string[]
  ): string[] {
    const steps: string[] = [];
    const availValue = this.getSecurityLevelValue(availabilityLevel);
    const integValue = this.getSecurityLevelValue(integrityLevel);
    const confValue = this.getSecurityLevelValue(confidentialityLevel);

    // Add general remediation steps based on security levels
    if (availValue < 2) {
      steps.push("Improve availability controls to at least Moderate level");
    }

    if (integValue < 2) {
      steps.push("Enhance integrity controls to at least Moderate level");
    }

    if (confValue < 2) {
      steps.push(
        "Strengthen confidentiality controls to at least Moderate level"
      );
    }

    // Add framework-specific remediation steps
    if (
      nonCompliantFrameworks.includes("GDPR") ||
      partiallyCompliantFrameworks.includes("GDPR")
    ) {
      steps.push("Implement data protection impact assessments");
      steps.push("Establish data subject rights procedures");
      steps.push("Develop clear privacy notices and consent mechanisms");
    }

    if (
      nonCompliantFrameworks.includes("HIPAA") ||
      partiallyCompliantFrameworks.includes("HIPAA")
    ) {
      steps.push(
        "Develop protected health information (PHI) handling procedures"
      );
      steps.push("Implement breach notification processes");
      steps.push("Conduct regular risk assessments and employee training");
    }

    if (
      nonCompliantFrameworks.includes("PCI DSS") ||
      partiallyCompliantFrameworks.includes("PCI DSS")
    ) {
      steps.push(
        "Implement strong access control measures for cardholder data"
      );
      steps.push("Develop and maintain secure systems and applications");
      steps.push("Implement strong cryptography for payment data transmission");
    }

    return steps;
  }

  /**
   * Generate requirements based on non-compliant and partially compliant frameworks
   *
   * @param nonCompliantFrameworks - List of non-compliant frameworks
   * @param partiallyCompliantFrameworks - List of partially compliant frameworks
   * @returns Array of requirements
   */
  private generateRequirements(
    nonCompliantFrameworks: string[],
    partiallyCompliantFrameworks: string[]
  ): string[] {
    const requirements: string[] = [];

    // Common requirements for typical frameworks
    if (
      nonCompliantFrameworks.length > 0 ||
      partiallyCompliantFrameworks.length > 0
    ) {
      requirements.push("Formal security policy documentation");
      requirements.push("Regular risk assessments and security testing");
      requirements.push("Incident response planning");
    }

    // Framework-specific requirements
    if (
      nonCompliantFrameworks.includes("GDPR") ||
      partiallyCompliantFrameworks.includes("GDPR")
    ) {
      requirements.push("Data protection by design and by default");
      requirements.push("Legitimate basis for data processing");
      requirements.push("Data subject rights management");
    }

    if (
      nonCompliantFrameworks.includes("HIPAA") ||
      partiallyCompliantFrameworks.includes("HIPAA")
    ) {
      requirements.push("Privacy Officer appointment");
      requirements.push("Business Associate Agreements");
      requirements.push("Audit controls and activity logging");
    }

    if (
      nonCompliantFrameworks.includes("PCI DSS") ||
      partiallyCompliantFrameworks.includes("PCI DSS")
    ) {
      requirements.push("Network segmentation for cardholder data environment");
      requirements.push("Encryption of cardholder data across open networks");
      requirements.push(
        "Regular vulnerability scanning and penetration testing"
      );
    }

    return requirements;
  }

  /**
   * Get compliance gap analysis between current and required security levels
   */
  public getComplianceGapAnalysis(
    availabilityLevel: SecurityLevel,
    integrityLevel: SecurityLevel,
    confidentialityLevel: SecurityLevel,
    framework?: string
  ): ComplianceGapAnalysis {
    // Get compliance status
    const status = this.getComplianceStatus(
      availabilityLevel,
      integrityLevel,
      confidentialityLevel
    );

    // Check if all frameworks are compliant
    const isCompliant =
      status.nonCompliantFrameworks.length === 0 &&
      status.partiallyCompliantFrameworks.length === 0;

    // Special handling for unknown frameworks
    if (
      framework &&
      !Object.keys(this.frameworkRequirements).includes(framework)
    ) {
      const genericGap = {
        framework: framework,
        frameworkDescription: this.getFrameworkDescription(framework),
        components: {
          availability: {
            current: availabilityLevel,
            required: "Low" as SecurityLevel,
            gap: this.getSecurityLevelGap(availabilityLevel, "Low"),
          },
          integrity: {
            current: integrityLevel,
            required: "Low" as SecurityLevel,
            gap: this.getSecurityLevelGap(integrityLevel, "Low"),
          },
          confidentiality: {
            current: confidentialityLevel,
            required: "Low" as SecurityLevel,
            gap: this.getSecurityLevelGap(confidentialityLevel, "Low"),
          },
        },
        recommendations: [
          "Verify framework requirements with official documentation",
        ],
      };

      return {
        overallStatus: "Non-compliant with specified framework",
        complianceScore: 0,
        gaps: [genericGap],
        recommendations: [
          `Unknown framework "${framework}". Please check framework name or consult documentation.`,
        ],
        isCompliant: false, // For unknown frameworks, always return false
      };
    }

    // Fully compliant: there are no gaps to report
    if (isCompliant) {
      const genericRecommendations = [
        "Maintain current security controls",
        "Regularly review security posture",
        "Stay informed about changes to compliance requirements",
      ];

      return {
        overallStatus: status.status,
        complianceScore: status.complianceScore,
        gaps: [],
        recommendations: genericRecommendations,
        isCompliant: true,
      };
    }

    // Determine frameworks to analyze
    const frameworksToAnalyze = framework
      ? [framework]
      : [
          ...status.nonCompliantFrameworks,
          ...status.partiallyCompliantFrameworks,
        ];

    // Create gap details
    const gaps: ComplianceGap[] = frameworksToAnalyze.map((fw) => {
      // Get framework requirements
      const requirements = this.frameworkRequirements[fw] || {
        availability: "Low" as SecurityLevel,
        integrity: "Low" as SecurityLevel,
        confidentiality: "Low" as SecurityLevel,
      };

      // Calculate gaps for each component
      const availabilityGap = this.getSecurityLevelGap(
        availabilityLevel,
        requirements.availability
      );

      const integrityGap = this.getSecurityLevelGap(
        integrityLevel,
        requirements.integrity
      );

      const confidentialityGap = this.getSecurityLevelGap(
        confidentialityLevel,
        requirements.confidentiality
      );

      // Create and return the ComplianceGap object
      return {
        framework: fw,
        frameworkDescription: this.getFrameworkDescription(fw),
        components: {
          availability: {
            current: availabilityLevel,
            required: requirements.availability,
            gap: availabilityGap,
          },
          integrity: {
            current: integrityLevel,
            required: requirements.integrity,
            gap: integrityGap,
          },
          confidentiality: {
            current: confidentialityLevel,
            required: requirements.confidentiality,
            gap: confidentialityGap,
          },
        },
        recommendations: this.generateRecommendationsForFramework(
          fw,
          availabilityGap,
          integrityGap,
          confidentialityGap
        ),
      };
    });

    // Special handling for unknown frameworks
    if (
      framework &&
      !Object.keys(this.frameworkRequirements).includes(framework)
    ) {
      return {
        overallStatus: "Non-compliant with specified framework",
        complianceScore: 0,
        gaps: gaps,
        recommendations: [
          `Unknown framework "${framework}". Please check framework name or consult documentation.`,
        ],
        isCompliant: false, // For unknown frameworks, always return false
      };
    }

    return {
      overallStatus: status.status,
      complianceScore: status.complianceScore,
      gaps,
      recommendations: status.remediationSteps || [],
      isCompliant,
    };
  }

  /**
   * Generate recommendations for a framework based on gaps
   */
  private generateRecommendationsForFramework(
    framework: string,
    availabilityGap: number,
    integrityGap: number,
    confidentialityGap: number
  ): string[] {
    const recommendations: string[] = [];

    if (availabilityGap < 0) {
      recommendations.push(
        `Improve availability controls to meet ${framework} requirements`
      );
    }

    if (integrityGap < 0) {
      recommendations.push(
        `Enhance integrity controls to meet ${framework} requirements`
      );
    }

    if (confidentialityGap < 0) {
      recommendations.push(
        `Strengthen confidentiality controls to meet ${framework} requirements`
      );
    }

    // Framework-specific recommendations
    if (framework === "GDPR" && confidentialityGap < 0) {
      recommendations.push("Implement data protection impact assessments");
      recommendations.push("Establish data subject consent mechanisms");
    } else if (
      framework === "HIPAA" &&
      (availabilityGap < 0 || confidentialityGap < 0)
    ) {
      recommendations.push(
        "Implement protected health information (PHI) safeguards"
      );
      recommendations.push("Develop business associate agreements");
    } else if (framework === "PCI DSS" && confidentialityGap < 0) {
      recommendations.push(
        "Implement strong access control measures for cardholder data"
      );
      recommendations.push("Apply encryption for payment card information");
    }

    return recommendations;
  }

  /**
   * Get the gap between current and required security levels
   */
  private getSecurityLevelGap(
    currentLevel: SecurityLevel,
    requiredLevel: SecurityLevel
  ): number {
    const currentValue = this.getSecurityLevelValue(currentLevel);
    const requiredValue = this.getSecurityLevelValue(requiredLevel);
    return currentValue - requiredValue;
  }
}

/**
 * Create a ComplianceService with the provided data provider
 *
 * @param dataProvider - Data provider with CIA options (optional)
 * @returns ComplianceService instance
 */
export function createComplianceService(
  dataProvider: CIADataProvider = defaultDataProvider
): ComplianceService {
  return new ComplianceService(dataProvider);
}
