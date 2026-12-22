import React from "react";
import type { CIAComponent } from "../../types/cia";
import type { SecurityResource } from "../../types/securityResources";
import { CIA_COMPONENTS, getCIAColors } from "../../utils/ciaColorUtils";
import { formatDataLabel } from "../../utils/formatUtils";
import { cn } from "../../utils/tailwindClassHelpers";

/** Props for the {@link ResourceCard} component. */
export interface ResourceCardProps {
  /** Resource to link to */
  resource: SecurityResource;
  /** Additional CSS classes */
  className?: string;
  /** Test ID for automated testing */
  testId?: string;
}

const MAX_TAGS = 3;

const COMPONENT_BORDERS: Record<CIAComponent, string> = {
  confidentiality: "border-l-purple-500 dark:border-l-purple-400",
  integrity: "border-l-green-500 dark:border-l-green-400",
  availability: "border-l-blue-500 dark:border-l-blue-400",
};

const NEUTRAL_BADGE =
  "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200";

/**
 * The CIA component a resource covers. Some data sets store it in `type`.
 */
function getResourceComponent({
  component,
  type,
}: SecurityResource): CIAComponent | undefined {
  return CIA_COMPONENTS.find((item) => item === component || item === type);
}

/**
 * Accent classes: the component's color, or gray for general resources.
 */
function getAccent(component: CIAComponent | undefined): {
  border: string;
  badge: string;
} {
  if (component) {
    return {
      border: COMPONENT_BORDERS[component],
      badge: getCIAColors(component).badge,
    };
  }
  return {
    border: "border-l-gray-300 dark:border-l-gray-600",
    badge: NEUTRAL_BADGE,
  };
}

/**
 * Link to an external security resource, opened in a new tab.
 *
 * A left accent encodes the CIA component. Text wraps instead of being cut
 * short, and only the first three tags are shown.
 */
const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  className = "",
  testId = "resource-item",
}) => {
  const component = getResourceComponent(resource);
  const accent = getAccent(component);
  const tags = resource.tags ?? [];
  const facts = [
    ["Component", resource.component],
    ["Source", resource.source],
    ["Level", resource.level],
  ].filter(([, value]) => Boolean(value));

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "block w-full min-w-0 rounded-md border border-l-4 p-md transition-shadow hover:shadow-md",
        accent.border,
        className
      )}
      data-testid={testId}
    >
      <span className="flex items-start justify-between gap-sm">
        <span className="min-w-0 text-body font-semibold text-gray-900 dark:text-gray-100">
          <span>{resource.title}</span>
          <span aria-hidden="true"> ↗</span>{" "}
          <span className="sr-only">(opens in a new tab)</span>
        </span>
        <span
          className={cn(
            "shrink-0 rounded-sm px-sm text-caption font-medium",
            accent.badge
          )}
        >
          {formatDataLabel(resource.type || "General")}
        </span>
      </span>

      {resource.description && (
        <span className="mt-xs block text-body text-gray-700 dark:text-gray-300">
          {resource.description}
        </span>
      )}

      {facts.length > 0 && (
        <span className="mt-sm flex flex-wrap gap-x-md gap-y-xs text-caption text-gray-600 dark:text-gray-400">
          {facts.map(([label, value]) => (
            <span key={label}>
              {label}: {value}
            </span>
          ))}
        </span>
      )}

      {tags.length > 0 && (
        <span className="mt-sm flex flex-wrap gap-xs text-caption">
          {tags.slice(0, MAX_TAGS).map((tag) => (
            <span key={tag} className={cn("rounded-sm px-sm", NEUTRAL_BADGE)}>
              {tag.replace(/_/g, " ")}
            </span>
          ))}
          {tags.length > MAX_TAGS && (
            <span className="text-gray-600 dark:text-gray-400">
              +{tags.length - MAX_TAGS}
            </span>
          )}
        </span>
      )}
    </a>
  );
};

export default ResourceCard;
