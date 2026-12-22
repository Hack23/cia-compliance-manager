import type { BusinessItem } from "../types/businessImpact";

/** A statement with one ending per tier, weakest configuration first. */
interface TieredStatement {
  title: string;
  icon: string;
  tiers: readonly [string, string, string, string];
}

const CONSIDERATIONS: readonly TieredStatement[] = [
  {
    title: "Resource Requirements",
    icon: "👥",
    tiers: [
      "Security levels of this tier typically require minimal resources and can be implemented with existing staff.",
      "Security levels of this tier typically require moderate resources including some specialized expertise.",
      "Security levels of this tier typically require significant resources and dedicated security personnel.",
      "Security levels of this tier typically require extensive resources and specialized security expertise.",
    ],
  },
  {
    title: "Maintenance Overhead",
    icon: "🔧",
    tiers: [
      "Ongoing maintenance will require minimal effort with basic monitoring.",
      "Ongoing maintenance will require regular attention and periodic reviews.",
      "Ongoing maintenance will require dedicated staff time and routine assessments.",
      "Ongoing maintenance will require continuous monitoring and regular reassessment.",
    ],
  },
  {
    title: "Organizational Impact",
    icon: "🏢",
    tiers: [
      "These security controls will have minimal impact on business processes.",
      "These security controls will have some impact on business processes requiring minor adjustments.",
      "These security controls will have moderate impact on business processes requiring training and adaptation.",
      "These security controls will have significant impact requiring process redesign and extensive training.",
    ],
  },
];

const BENEFITS: readonly TieredStatement[] = [
  {
    title: "Risk Reduction",
    icon: "🛡️",
    tiers: [
      "Basic protection against common threats.",
      "Moderate risk reduction for most business scenarios.",
      "Significant protection against advanced threats.",
      "Comprehensive protection against sophisticated attacks.",
    ],
  },
  {
    title: "Compliance Coverage",
    icon: "✅",
    tiers: [
      "These security controls provide minimal compliance coverage for basic requirements.",
      "These security controls provide moderate compliance coverage for common regulations.",
      "These security controls provide substantial compliance coverage for most frameworks.",
      "These security controls provide comprehensive compliance with stringent regulatory requirements.",
    ],
  },
  {
    title: "Business Enablement",
    icon: "📈",
    tiers: [
      "Security at this level enables basic business operations with minimal protection.",
      "Security at this level supports standard business functions with adequate protection.",
      "Security at this level enables business growth with strong security assurances.",
      "Security at this level provides competitive advantage through superior security posture.",
    ],
  },
  {
    title: "Customer Trust",
    icon: "🤝",
    tiers: [
      "This security profile meets minimal customer expectations.",
      "This security profile satisfies standard customer security requirements.",
      "This security profile exceeds typical customer security expectations.",
      "This security profile establishes your organization as a security leader in the industry.",
    ],
  },
];

/**
 * Map the sum of the three CIA level values (0-12) to a tier index.
 */
function getTier(totalLevelValue: number): 0 | 1 | 2 | 3 {
  if (totalLevelValue < 3) return 0;
  if (totalLevelValue < 6) return 1;
  if (totalLevelValue < 9) return 2;
  return 3;
}

function toItems(
  statements: readonly TieredStatement[],
  totalLevelValue: number
): BusinessItem[] {
  const tier = getTier(totalLevelValue);
  return statements.map(({ title, icon, tiers }) => ({
    title,
    icon,
    description: tiers[tier],
  }));
}

/**
 * Implementation considerations for a CIA configuration.
 *
 * @param totalLevelValue - Sum of the three CIA level values (0-12)
 * @param complexity - Implementation complexity label, e.g. "Moderate"
 * @returns Considerations in display order
 */
export function getImplementationConsiderations(
  totalLevelValue: number,
  complexity: string
): BusinessItem[] {
  return [
    {
      title: "Implementation Effort",
      icon: "⚙️",
      description: `${complexity} complexity implementation requiring appropriate planning and resources.`,
    },
    ...toItems(CONSIDERATIONS, totalLevelValue),
  ];
}

/**
 * Business benefits of a CIA configuration.
 *
 * @param totalLevelValue - Sum of the three CIA level values (0-12)
 * @returns Benefits in display order
 */
export function getBusinessBenefits(totalLevelValue: number): BusinessItem[] {
  return toItems(BENEFITS, totalLevelValue);
}
