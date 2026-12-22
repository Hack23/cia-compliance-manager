import type { CIAComponent, SecurityLevel } from "../types/cia";

/** Value statements per strength of control. */
const VALUE_STATEMENTS: Record<
  CIAComponent,
  { basic: string[]; moderate: string[]; strong: string[] }
> = {
  availability: {
    basic: [
      "Basic operational continuity",
      "Minimal protection against service disruptions",
    ],
    moderate: [
      "Predictable system access and reliable operations",
      "Improved user satisfaction through consistent service delivery",
      "Enhanced operational efficiency with reduced downtime",
    ],
    strong: [
      "Near-continuous operations even during adverse events",
      "Competitive advantage through superior service reliability",
      "Protected revenue streams with minimal service interruptions",
      "Maintained customer trust through consistent service delivery",
    ],
  },
  integrity: {
    basic: [
      "Basic data consistency",
      "Minimal protection against data errors",
    ],
    moderate: [
      "Trustworthy data for operational and strategic decisions",
      "Reduced costs from data errors and reconciliation efforts",
      "Improved compliance posture with accurate record-keeping",
    ],
    strong: [
      "Data you can stake your business reputation on",
      "Enhanced business intelligence through high-quality data",
      "Reduced fraud risk with validated transactions",
      "Defensible audit trail for regulatory scrutiny",
    ],
  },
  confidentiality: {
    basic: [
      "Basic information protection",
      "Minimal safeguards for sensitive data",
    ],
    moderate: [
      "Protected intellectual property and business secrets",
      "Reduced risk of data breaches and associated costs",
      "Enhanced customer and partner trust in data handling",
    ],
    strong: [
      "Secured competitive advantage through protected innovations",
      "Strengthened customer trust with demonstrable privacy controls",
      "Reputation as a secure business partner",
      "Reduced breach-related costs and regulatory penalties",
    ],
  },
};

const EXPERTISE: Record<CIAComponent, Record<SecurityLevel, string[]>> = {
  confidentiality: {
    None: ["No specific expertise required"],
    Low: ["Basic security knowledge", "Access control fundamentals"],
    Moderate: [
      "Identity management",
      "Encryption technologies",
      "Authentication systems",
    ],
    High: [
      "Advanced cryptography",
      "Identity and access management",
      "Security architecture",
      "Data protection",
    ],
    "Very High": [
      "Security architecture",
      "Advanced cryptography",
      "Zero-trust implementation",
      "Data protection specialization",
      "Hardware security",
    ],
  },
  integrity: {
    None: ["No specific expertise required"],
    Low: ["Basic data validation", "Error handling"],
    Moderate: [
      "Data validation techniques",
      "Database integrity",
      "Error handling",
    ],
    High: [
      "Cryptographic verification",
      "Digital signatures",
      "Secure logging",
      "Change management",
    ],
    "Very High": [
      "Advanced cryptography",
      "Formal verification",
      "Distributed ledger technologies",
      "Immutable logging systems",
    ],
  },
  availability: {
    None: ["No specific expertise required"],
    Low: ["Basic system monitoring", "Manual recovery procedures"],
    Moderate: ["System redundancy", "Backup management", "Basic load balancing"],
    High: [
      "High availability architecture",
      "Disaster recovery",
      "Advanced monitoring",
      "Automated failover",
    ],
    "Very High": [
      "Distributed systems",
      "Site reliability engineering",
      "Global load balancing",
      "Chaos engineering",
      "Real-time recovery systems",
    ],
  },
};

/**
 * Business value statements for a component when no service provides them.
 *
 * @param component - CIA component
 * @param level - Selected security level
 * @returns Statements in display order
 */
export function getDefaultValueStatements(
  component: CIAComponent,
  level: SecurityLevel
): string[] {
  const statements = VALUE_STATEMENTS[component];
  if (level === "High" || level === "Very High") return statements.strong;
  return level === "Moderate" ? statements.moderate : statements.basic;
}

/**
 * Expertise needed for a component when no service provides it.
 *
 * @param component - CIA component
 * @param level - Selected security level
 * @returns Skills in display order
 */
export function getDefaultExpertise(
  component: CIAComponent,
  level: SecurityLevel
): string[] {
  return EXPERTISE[component][level] ?? ["General security knowledge"];
}
