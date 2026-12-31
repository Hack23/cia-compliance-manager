import { BASE_IMPLEMENTATION_COSTS } from "../constants/costConstants";
import roiEstimatesData from "../data/security/roiEstimatesData";
import { CIADataProvider } from "../types/cia-services";

/**
 * Creates the default data provider. CAPEX/OPEX derive from the canonical
 * BASE_IMPLEMENTATION_COSTS table (USD) in constants/costConstants, and ROI
 * estimates come from data/security/roiEstimatesData.
 *
 * @returns A CIADataProvider instance with default data
 */
export function createDefaultDataProvider(): CIADataProvider {
  return {
    availabilityOptions: {
      None: {
        description: "No availability guarantees",
        technical: "No specific availability measures in place",
        businessImpact:
          "Business operations may experience frequent disruptions",
        capex: BASE_IMPLEMENTATION_COSTS.None.capex,
        opex: BASE_IMPLEMENTATION_COSTS.None.opex,
        bg: "",
        text: "",
        recommendations: [],
      },
      Low: {
        description: "Basic availability",
        technical: "Single server deployment with basic backup",
        businessImpact:
          "May experience occasional downtime with recovery within 24-48 hours",
        capex: BASE_IMPLEMENTATION_COSTS.Low.capex,
        opex: BASE_IMPLEMENTATION_COSTS.Low.opex,
        bg: "",
        text: "",
        recommendations: [
          "Implement basic monitoring",
          "Create backup procedures",
        ],
      },
      Moderate: {
        description: "Standard availability",
        technical: "Server redundancy within a single location",
        businessImpact: "Limited downtime with recovery within 4-8 hours",
        capex: BASE_IMPLEMENTATION_COSTS.Moderate.capex,
        opex: BASE_IMPLEMENTATION_COSTS.Moderate.opex,
        bg: "",
        text: "",
        recommendations: [
          "Add redundant infrastructure",
          "Implement automated backups",
        ],
      },
      High: {
        description: "Enhanced availability",
        technical: "Multi-site redundancy with active-passive configuration",
        businessImpact: "Minimal downtime with recovery within 15-60 minutes",
        capex: BASE_IMPLEMENTATION_COSTS.High.capex,
        opex: BASE_IMPLEMENTATION_COSTS.High.opex,
        bg: "",
        text: "",
        recommendations: [
          "Deploy multi-region infrastructure",
          "Implement automated failover",
        ],
      },
      "Very High": {
        description: "Maximum availability",
        technical:
          "Global multi-site redundancy with active-active configuration",
        businessImpact:
          "Near-continuous operations with recovery within minutes",
        capex: BASE_IMPLEMENTATION_COSTS["Very High"].capex,
        opex: BASE_IMPLEMENTATION_COSTS["Very High"].opex,
        bg: "",
        text: "",
        recommendations: [
          "Implement global load balancing",
          "Deploy distributed architecture",
        ],
      },
    },

    integrityOptions: {
      None: {
        description: "No data integrity controls",
        technical: "No validation or checking of data",
        businessImpact: "High risk of data corruption and errors",
        capex: BASE_IMPLEMENTATION_COSTS.None.capex,
        opex: BASE_IMPLEMENTATION_COSTS.None.opex,
        bg: "",
        text: "",
        recommendations: [],
      },
      Low: {
        description: "Basic integrity checks",
        technical: "Basic input validation and error checking",
        businessImpact: "Reduced but still significant risk of data errors",
        capex: BASE_IMPLEMENTATION_COSTS.Low.capex,
        opex: BASE_IMPLEMENTATION_COSTS.Low.opex,
        bg: "",
        text: "",
        recommendations: [
          "Implement basic input validation",
          "Add error logging",
        ],
      },
      Moderate: {
        description: "Standard integrity controls",
        technical: "Comprehensive validation and error handling",
        businessImpact: "Moderate protection against data corruption",
        capex: BASE_IMPLEMENTATION_COSTS.Moderate.capex,
        opex: BASE_IMPLEMENTATION_COSTS.Moderate.opex,
        bg: "",
        text: "",
        recommendations: [
          "Implement data validation framework",
          "Add data quality monitoring",
        ],
      },
      High: {
        description: "Enhanced integrity controls",
        technical: "Cryptographic verification and advanced validation",
        businessImpact: "Strong protection against data corruption",
        capex: BASE_IMPLEMENTATION_COSTS.High.capex,
        opex: BASE_IMPLEMENTATION_COSTS.High.opex,
        bg: "",
        text: "",
        recommendations: [
          "Implement digital signatures",
          "Deploy integrity monitoring",
        ],
      },
      "Very High": {
        description: "Maximum integrity controls",
        technical: "Blockchain or immutable ledger technologies",
        businessImpact: "Highest level of protection against data tampering",
        capex: BASE_IMPLEMENTATION_COSTS["Very High"].capex,
        opex: BASE_IMPLEMENTATION_COSTS["Very High"].opex,
        bg: "",
        text: "",
        recommendations: [
          "Implement immutable audit logs",
          "Deploy blockchain technology",
        ],
      },
    },

    confidentialityOptions: {
      None: {
        description: "No confidentiality controls",
        technical: "No encryption or access controls",
        businessImpact: "Data is openly accessible to anyone",
        capex: BASE_IMPLEMENTATION_COSTS.None.capex,
        opex: BASE_IMPLEMENTATION_COSTS.None.opex,
        bg: "",
        text: "",
        recommendations: [],
      },
      Low: {
        description: "Basic confidentiality",
        technical: "Basic access controls and limited encryption",
        businessImpact: "Basic protection for non-sensitive data",
        capex: BASE_IMPLEMENTATION_COSTS.Low.capex,
        opex: BASE_IMPLEMENTATION_COSTS.Low.opex,
        bg: "",
        text: "",
        recommendations: [
          "Implement basic authentication",
          "Add access controls",
        ],
      },
      Moderate: {
        description: "Standard confidentiality",
        technical: "Role-based access control and data-at-rest encryption",
        businessImpact: "Adequate protection for most business data",
        capex: BASE_IMPLEMENTATION_COSTS.Moderate.capex,
        opex: BASE_IMPLEMENTATION_COSTS.Moderate.opex,
        bg: "",
        text: "",
        recommendations: ["Implement RBAC", "Deploy data-at-rest encryption"],
      },
      High: {
        description: "Enhanced confidentiality",
        technical: "End-to-end encryption and multi-factor authentication",
        businessImpact: "Strong protection for sensitive data",
        capex: BASE_IMPLEMENTATION_COSTS.High.capex,
        opex: BASE_IMPLEMENTATION_COSTS.High.opex,
        bg: "",
        text: "",
        recommendations: ["Implement E2E encryption", "Deploy MFA"],
      },
      "Very High": {
        description: "Maximum confidentiality",
        technical: "Zero-trust architecture with advanced encryption",
        businessImpact: "Highest level of protection for critical data",
        capex: BASE_IMPLEMENTATION_COSTS["Very High"].capex,
        opex: BASE_IMPLEMENTATION_COSTS["Very High"].opex,
        bg: "",
        text: "",
        recommendations: [
          "Implement zero-trust architecture",
          "Deploy homomorphic encryption",
        ],
      },
    },

    roiEstimates: roiEstimatesData,
  };
}

/**
 * Shared default data provider instance. This is the single canonical
 * provider used by the factories and hooks so every consumer reads the
 * same cost/ROI model (BASE_IMPLEMENTATION_COSTS, USD) instead of building
 * divergent per-call providers.
 */
export const defaultDataProvider: CIADataProvider = createDefaultDataProvider();
