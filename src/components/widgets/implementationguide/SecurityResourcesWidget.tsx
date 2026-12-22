import React, { useMemo, useRef, useState } from "react";
import { WIDGET_ICONS, WIDGET_TITLES } from "../../../constants/appConstants";
import {
  SECURITY_RESOURCES_TEST_IDS,
  SECURITY_RESOURCES_WIDGET_IDS,
} from "../../../constants/testIds";
import { useCIAContentService } from "../../../hooks/useCIAContentService";
import { useWideWidget } from "../../../hooks/useWideWidget";
import type { CIAComponent, SecurityLevel } from "../../../types/cia";
import type { TechnicalImplementationDetails } from "../../../types/cia-services";
import type { SecurityResource } from "../../../types/securityResources";
import type { SecurityResourcesWidgetProps } from "../../../types/widget-props";
import { formatDataLabel } from "../../../utils/formatUtils";
import logger from "../../../utils/logger";
import { WidgetClasses } from "../../../utils/tailwindClassHelpers";
import { isObject } from "../../../utils/typeGuards";
import Disclosure from "../../common/Disclosure";
import Pagination from "../../common/Pagination";
import ResourceCard from "../../common/ResourceCard";
import WidgetContainer from "../../common/WidgetContainer";
import WidgetErrorBoundary from "../../common/WidgetErrorBoundary";
import ImplementationGuidancePanel from "./ImplementationGuidancePanel";

const TOP_RESOURCES_PERCENTAGE = 0.5; // 50%
const MIN_TOP_RESOURCES = 5;
/** Widget width in pixels from which filters sit beside the list. */
const WIDE_LAYOUT_BREAKPOINT = 760;

/**
 * Helper function to extract relevance score from a security resource
 * @param resource - The security resource to extract score from
 * @returns The relevance score, defaulting to 0 if not available
 */
const getResourceRelevanceScore = (resource: SecurityResource): number => {
  return isObject(resource) && "relevance" in resource && typeof resource.relevance === "number"
    ? resource.relevance
    : 0;
};

/**
 * Remove resources listed for several components and sort by relevance.
 */
function prepareResources(resources: SecurityResource[]): SecurityResource[] {
  const unique = new Map<string, SecurityResource>();
  resources.forEach((resource) => {
    const key = resource.url || resource.title;
    if (!unique.has(key)) unique.set(key, resource);
  });
  return [...unique.values()].sort(
    (a, b) =>
      getResourceRelevanceScore(b) - getResourceRelevanceScore(a) ||
      a.title.localeCompare(b.title)
  );
}

/**
 * Whether a resource's title, description, or a tag contains the search term.
 */
function matchesSearch(resource: SecurityResource, term: string): boolean {
  return [resource.title, resource.description, ...(resource.tags ?? [])].some(
    (text) => text?.toLowerCase().includes(term)
  );
}

interface ResourceFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  categories: string[];
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

/**
 * Search field and category buttons.
 */
const ResourceFilters: React.FC<ResourceFiltersProps> = ({
  searchTerm,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
}) => {
  const options = [
    { category: null, label: "All Resources", id: "category-all" },
    ...categories.map((category, index) => ({
      category,
      label: formatDataLabel(category),
      id: `category-${index}`,
    })),
  ];

  return (
    <div className="space-y-md">
      <div>
        <label
          htmlFor="resource-search"
          className="mb-xs block text-body font-medium"
        >
          Search Resources
        </label>
        <input
          id="resource-search"
          type="search"
          className="min-h-11 w-full rounded-md border border-gray-400 bg-white px-md text-body dark:border-gray-500 dark:bg-gray-900"
          placeholder="Title, description, or tag"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          data-testid={SECURITY_RESOURCES_WIDGET_IDS.input("search")}
        />
      </div>

      {categories.length > 0 && (
        <div role="group" aria-labelledby="resource-categories-heading">
          <p
            id="resource-categories-heading"
            className="mb-xs text-body font-medium"
          >
            Categories
          </p>
          <div className="flex flex-wrap gap-xs">
            {options.map(({ category, label, id }) => (
              <button
                key={id}
                type="button"
                className="min-h-11 rounded-md border px-md text-body text-gray-700 transition-colors hover:bg-gray-100 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white dark:text-gray-200 dark:hover:bg-gray-700"
                onClick={() => onCategoryChange(category)}
                data-testid={SECURITY_RESOURCES_WIDGET_IDS.button(id)}
                aria-pressed={selectedCategory === category}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Widget that displays security resources and implementation guides
 * 
 * This component provides security practitioners with relevant resources,
 * implementation guides, and best practices to help implement appropriate
 * security controls for the selected security levels. It bridges the gap
 * between security requirements and practical implementation.
 * 
 * ## Features
 * - Dynamic resource filtering based on security levels
 * - Categorized display of resources by CIA component
 * - Support for limiting displayed resources
 * - Top resources filtering for focused guidance
 * - Loading and error states
 * - Accessible and responsive design
 * 
 * ## Business Perspective
 * 
 * This widget accelerates security implementation by providing practitioners
 * with immediately actionable guidance, reducing research time and ensuring
 * best practices are followed. It improves security ROI by helping teams
 * implement controls correctly the first time. 📚
 * 
 * @component
 * 
 * @example
 * ```tsx
 * // Basic usage with uniform security levels
 * <SecurityResourcesWidget
 *   availabilityLevel="Moderate"
 *   integrityLevel="Moderate"
 *   confidentialityLevel="Moderate"
 * />
 * 
 * // Advanced usage with custom configuration
 * <SecurityResourcesWidget
 *   availabilityLevel="High"
 *   integrityLevel="Very High"
 *   confidentialityLevel="Moderate"
 *   maxItems={12}
 *   showTopResourcesOnly={true}
 *   className="border-2 border-gray-200 p-md"
 *   testId="main-security-resources"
 * />
 * ```
 */
const SecurityResourcesWidget: React.FC<SecurityResourcesWidgetProps> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = SECURITY_RESOURCES_TEST_IDS.WIDGET,
  maxItems = 8,
  showTopResourcesOnly = false,
}) => {
  const {
    ciaContentService,
    error: serviceError,
    isLoading,
  } = useCIAContentService();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [requestedPage, setRequestedPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  useWideWidget(contentRef, WIDE_LAYOUT_BREAKPOINT, () => setShowFilters(true));

  const { resources, guides } = useMemo((): {
    resources: SecurityResource[];
    guides: (TechnicalImplementationDetails | undefined)[];
  } => {
    const selections: [CIAComponent, SecurityLevel][] = [
      ["availability", availabilityLevel],
      ["integrity", integrityLevel],
      ["confidentiality", confidentialityLevel],
    ];
    try {
      return {
        resources: prepareResources(
          selections.flatMap(
            (selection) =>
              ciaContentService?.getSecurityResources?.(...selection) ?? []
          )
        ),
        // Missing guides stay in place: the panel identifies them by position.
        guides: selections.map((selection) =>
          ciaContentService?.getTechnicalImplementation?.(...selection)
        ),
      };
    } catch (err) {
      logger.error("Error getting security resources", err);
      return { resources: [], guides: [] };
    }
  }, [
    ciaContentService,
    availabilityLevel,
    integrityLevel,
    confidentialityLevel,
  ]);

  const categories = useMemo(
    () =>
      [...new Set(resources.flatMap(({ category }) => category || []))].sort(),
    [resources]
  );
  // A level change can remove the selected category or the current page.
  const activeCategory =
    selectedCategory !== null && categories.includes(selectedCategory)
      ? selectedCategory
      : null;

  const filteredResources = useMemo(() => {
    const candidates = showTopResourcesOnly
      ? resources.slice(
          0,
          Math.max(
            Math.ceil(resources.length * TOP_RESOURCES_PERCENTAGE),
            MIN_TOP_RESOURCES
          )
        )
      : resources;
    const term = searchTerm.trim().toLowerCase();

    return candidates.filter(
      (resource) =>
        (activeCategory === null || resource.category === activeCategory) &&
        (term === "" || matchesSearch(resource, term))
    );
  }, [resources, activeCategory, searchTerm, showTopResourcesOnly]);

  const totalPages = Math.max(1, Math.ceil(filteredResources.length / maxItems));
  const currentPage = Math.min(requestedPage, totalPages);
  const visibleResources = filteredResources.slice(
    (currentPage - 1) * maxItems,
    currentPage * maxItems
  );
  const hasFilters = activeCategory !== null || searchTerm.trim() !== "";

  const clearFilters = (): void => {
    setSearchTerm("");
    setSelectedCategory(null);
    setRequestedPage(1);
  };

  return (
    <WidgetErrorBoundary widgetName="Security Resources">
      <WidgetContainer
        title={WIDGET_TITLES.SECURITY_RESOURCES || "Security Resources"}
        icon={WIDGET_ICONS.SECURITY_RESOURCES || "📚"}
        className={className}
        testId={testId}
        isLoading={isLoading}
        error={serviceError}
      >
        <div ref={contentRef} className="space-y-lg">
          <p className={WidgetClasses.body}>
            Curated references for implementing your selected security levels.
          </p>

          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-lg @min-[760px]:grid-cols-[16rem_minmax(0,1fr)]">
            <Disclosure
              title="Filters and Search"
              icon="🔍"
              expanded={showFilters}
              onToggle={setShowFilters}
              buttonTestId={`${testId}-toggle-filters`}
            >
              <ResourceFilters
                searchTerm={searchTerm}
                onSearchChange={(term) => {
                  setSearchTerm(term);
                  setRequestedPage(1);
                }}
                categories={categories}
                selectedCategory={activeCategory}
                onCategoryChange={(category) => {
                  setSelectedCategory(category);
                  setRequestedPage(1);
                }}
              />
            </Disclosure>

            <section aria-labelledby="resource-list-heading">
              <div className="mb-sm flex flex-wrap items-center justify-between gap-sm">
                <h3 id="resource-list-heading" className="text-body-lg font-semibold">
                  References
                </h3>
                <p aria-live="polite" className={WidgetClasses.body}>
                  {filteredResources.length}{" "}
                  {filteredResources.length === 1 ? "resource" : "resources"} found
                </p>
              </div>

              {filteredResources.length === 0 ? (
                <div
                  className={WidgetClasses.card}
                  data-testid={SECURITY_RESOURCES_WIDGET_IDS.label("no-resources")}
                >
                  <p className="text-body font-medium">No resources found.</p>
                  {hasFilters ? (
                    <button
                      type="button"
                      className="min-h-11 text-body font-medium text-primary-dark underline dark:text-primary-light"
                      onClick={clearFilters}
                    >
                      Clear filters
                    </button>
                  ) : (
                    <p className={WidgetClasses.body}>
                      There are no references for these security levels.
                    </p>
                  )}
                </div>
              ) : (
                <ul className={WidgetClasses.grid2Cols}>
                  {visibleResources.map((resource, index) => (
                    <li key={resource.url || resource.title} className="flex min-w-0">
                      <ResourceCard
                        resource={resource}
                        testId={`${testId}-resource-${index}`}
                      />
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-md">
                <Pagination
                  label="Resource pages"
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setRequestedPage}
                />
              </div>
            </section>
          </div>

          <ImplementationGuidancePanel
            implementationGuides={guides}
            availabilityLevel={availabilityLevel}
            integrityLevel={integrityLevel}
            confidentialityLevel={confidentialityLevel}
          />
        </div>
      </WidgetContainer>
    </WidgetErrorBoundary>
  );
};

export default SecurityResourcesWidget;
