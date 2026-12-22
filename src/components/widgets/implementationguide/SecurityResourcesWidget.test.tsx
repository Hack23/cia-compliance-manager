import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SecurityLevel } from "../../../types/cia";
import { EnhancedSecurityResource } from "../../../types/securityResources";
import SecurityResourcesWidget from "./SecurityResourcesWidget";

// Mock data for security resources
const mockResources: EnhancedSecurityResource[] = [
  {
    id: "resource-1",
    title: "Basic Security Guide",
    description: "Essential security guidelines for beginners",
    url: "https://example.com/security-basics",
    type: "general",
    securityLevels: ["Low", "Moderate"],
    components: ["availability", "integrity", "confidentiality"],
    tags: ["basics", "guidelines"],
    category: "documentation",
    source: "Security Org",
    relevance: 90,
    score: 90,
  },
  {
    id: "resource-2",
    title: "Authentication Best Practices",
    description: "Best practices for secure authentication",
    url: "https://example.com/auth-practices",
    type: "confidentiality",
    securityLevels: ["Moderate", "High"],
    components: ["confidentiality"],
    tags: ["authentication", "identity"],
    category: "best_practices",
    source: "Security Standards",
    relevance: 85,
    score: 85,
  },
  {
    id: "resource-3",
    title: "Advanced Encryption Techniques",
    description: "Advanced methods for data encryption",
    url: "https://example.com/encryption",
    type: "confidentiality",
    securityLevels: ["High", "Very High"],
    components: ["confidentiality"],
    tags: ["encryption", "cryptography"],
    category: "implementation",
    source: "Crypto Org",
    relevance: 75,
    score: 75,
  },
];

// Mock the security resource hook
vi.mock("../../../hooks/useCIAContentService", () => ({
  useCIAContentService: () => ({
    ciaContentService: {
      getSecurityResources: vi.fn().mockImplementation((component, level) => {
        return mockResources.filter(
          (r) =>
            r.components?.includes(component) &&
            r.securityLevels?.includes(level)
        );
      }),
      getTechnicalImplementation: vi
        .fn()
        .mockImplementation((component, level) => ({
          description: `Implementation guide for ${component} at ${level} level`,
          expertiseLevel: "Intermediate",
          developmentEffort: "Medium",
        })),
    },
    error: null,
    isLoading: false,
  }),
}));

// Mock the WidgetContainer component
vi.mock("../../../components/common/WidgetContainer", () => ({
  default: ({
    children,
    title,
    testId,
    className,
  }: {
    children: React.ReactNode;
    title: string;
    testId?: string;
    className?: string;
    isLoading?: boolean;
    error?: Error | null;
  }) => (
    <div data-testid={testId || "widget-container"} className={className || ""}>
      <h3>{title}</h3>
      <div className="widget-body">{children}</div>
    </div>
  ),
}));

// Mock ResourceCard component
vi.mock("../../../components/common/ResourceCard", () => ({
  default: ({ resource, testId }: { resource: any; testId?: string }) => (
    <div data-testid={testId || "resource-card"}>
      <h4>{resource.title}</h4>
      <p>{resource.description}</p>
    </div>
  ),
}));

describe("SecurityResourcesWidget", () => {
  const originalResizeObserver = globalThis.ResizeObserver;
  let resizeObserverCallback: ResizeObserverCallback | undefined;
  let observeMock: ReturnType<
    typeof vi.fn<
      (target: Element, options?: ResizeObserverOptions | undefined) => void
    >
  >;
  let disconnectMock: ReturnType<typeof vi.fn<() => void>>;

  class MockResizeObserver implements ResizeObserver {
    constructor(callback: ResizeObserverCallback) {
      resizeObserverCallback = callback;
    }

    observe(target: Element, options?: ResizeObserverOptions): void {
      observeMock(target, options);
    }

    unobserve(): void {
      return undefined;
    }

    disconnect(): void {
      disconnectMock();
    }
  }

  // Default props for the component
  const defaultProps = {
    availabilityLevel: "Moderate" as SecurityLevel,
    integrityLevel: "Moderate" as SecurityLevel,
    confidentialityLevel: "Moderate" as SecurityLevel,
    testId: "security-resources-widget",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    resizeObserverCallback = undefined;
    observeMock =
      vi.fn<
        (target: Element, options?: ResizeObserverOptions | undefined) => void
      >();
    disconnectMock = vi.fn<() => void>();
    globalThis.ResizeObserver =
      MockResizeObserver as unknown as typeof ResizeObserver;
  });

  afterEach(() => {
    vi.useRealTimers();
    globalThis.ResizeObserver = originalResizeObserver;
  });

  const emitObservedInlineSize = (inlineSize: number): void => {
    if (!resizeObserverCallback) {
      throw new Error("Expected ResizeObserver callback to be registered");
    }

    resizeObserverCallback(
      [
        {
          contentBoxSize: [
            { blockSize: 100, inlineSize },
          ] as readonly ResizeObserverSize[],
          contentRect: { width: inlineSize } as DOMRectReadOnly,
        } as ResizeObserverEntry,
      ],
      {} as ResizeObserver
    );
  };

  const getFiltersPanel = (): HTMLElement => {
    const panelId = screen
      .getByRole("button", { name: "Filters and Search" })
      .getAttribute("aria-controls");
    const panel = document.getElementById(panelId ?? "");

    if (!panel) {
      throw new Error("Expected the filters panel to be rendered");
    }

    return panel;
  };

  it("renders without crashing", () => {
    render(<SecurityResourcesWidget {...defaultProps} />);
    expect(screen.getByTestId("security-resources-widget")).toBeInTheDocument();
  });

  it("displays widget title and description", () => {
    render(<SecurityResourcesWidget {...defaultProps} />);
    // Use getAllByText instead of getByText to handle multiple matches
    const titleElements = screen.getAllByText("Security Resources");
    expect(titleElements.length).toBeGreaterThan(0);

    // Check for description text - use findByText since it might be async
    expect(
      screen.getByText(/Curated references for implementing/)
    ).toBeInTheDocument();
  });

  it("shows search input field", () => {
    render(<SecurityResourcesWidget {...defaultProps} />);

    const searchInput = screen.getByTestId("widget-security-resources-input-search");
    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveAttribute("type", "search");
    expect(searchInput).toHaveAccessibleName("Search Resources");
  });

  it("expands filters when the observed widget body is wide", () => {
    vi.useFakeTimers();

    render(<SecurityResourcesWidget {...defaultProps} />);
    expect(getFiltersPanel()).toHaveAttribute("aria-hidden", "true");

    act(() => {
      emitObservedInlineSize(800);
      vi.advanceTimersByTime(150);
    });

    expect(getFiltersPanel()).toHaveAttribute("aria-hidden", "false");
  });

  it("observes and disconnects the widget body resize observer", () => {
    const { unmount } = render(<SecurityResourcesWidget {...defaultProps} />);
    const observedElement = observeMock.mock.calls[0]?.[0];

    expect(observedElement).toBeInstanceOf(HTMLElement);
    expect((observedElement as HTMLElement).className).toContain("widget-body");

    unmount();

    expect(disconnectMock).toHaveBeenCalledOnce();
  });

  it("debounces wide-layout filter expansion from observed inline-size", () => {
    vi.useFakeTimers();

    render(<SecurityResourcesWidget {...defaultProps} />);
    expect(getFiltersPanel()).toHaveAttribute("aria-hidden", "true");

    act(() => {
      emitObservedInlineSize(800);
    });
    expect(getFiltersPanel()).toHaveAttribute("aria-hidden", "true");

    act(() => {
      vi.advanceTimersByTime(149);
    });
    expect(getFiltersPanel()).toHaveAttribute("aria-hidden", "true");

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(getFiltersPanel()).toHaveAttribute("aria-hidden", "false");
  });

  it("clears pending resize timers on unmount", () => {
    vi.useFakeTimers();

    const { unmount } = render(<SecurityResourcesWidget {...defaultProps} />);

    act(() => {
      emitObservedInlineSize(800);
    });
    expect(vi.getTimerCount()).toBe(1);

    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });

  it("lists each matching resource once, most relevant first", () => {
    render(<SecurityResourcesWidget {...defaultProps} />);

    // "Basic Security Guide" is returned for all three components.
    const list = screen.getByRole("region", { name: "References" });
    expect(
      within(list)
        .getAllByRole("heading", { level: 4 })
        .map((heading) => heading.textContent)
    ).toEqual(["Basic Security Guide", "Authentication Best Practices"]);
    expect(within(list).getByText("2 resources found")).toBeInTheDocument();
  });

  it("filters by search term and clears the filter", () => {
    render(<SecurityResourcesWidget {...defaultProps} />);
    const search = screen.getByTestId("widget-security-resources-input-search");

    fireEvent.change(search, { target: { value: " IDENTITY " } });
    expect(screen.getByText("Authentication Best Practices")).toBeInTheDocument();
    expect(screen.queryByText("Basic Security Guide")).not.toBeInTheDocument();

    fireEvent.change(search, { target: { value: "nothing matches" } });
    expect(screen.getByText("No resources found.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(search).toHaveValue("");
    expect(screen.getByText("Basic Security Guide")).toBeInTheDocument();
  });

  it("filters by category and drops the category when levels remove it", () => {
    const { rerender } = render(<SecurityResourcesWidget {...defaultProps} />);
    fireEvent.click(screen.getByRole("button", { name: "Filters and Search" }));
    const category = screen.getByRole("button", { name: "Documentation" });

    fireEvent.click(category);
    expect(category).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.queryByText("Authentication Best Practices")
    ).not.toBeInTheDocument();

    rerender(
      <SecurityResourcesWidget {...defaultProps} confidentialityLevel="Very High" availabilityLevel="None" integrityLevel="None" />
    );
    expect(
      screen.getByText("Advanced Encryption Techniques")
    ).toBeInTheDocument();
  });

  it("pages through resources and stays in range when levels change", () => {
    const { rerender } = render(
      <SecurityResourcesWidget {...defaultProps} maxItems={1} />
    );
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByText("Authentication Best Practices")).toBeInTheDocument();

    rerender(
      <SecurityResourcesWidget {...defaultProps} maxItems={1} confidentialityLevel="Low" />
    );
    expect(screen.getByText("Basic Security Guide")).toBeInTheDocument();
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("shows implementation tips section", () => {
    render(<SecurityResourcesWidget {...defaultProps} />);

    // Check for implementation tips section
    expect(screen.getByText("Implementation Tips")).toBeInTheDocument();
    expect(
      screen.getByText("Getting Started with Implementation")
    ).toBeInTheDocument();
  });

  it("handles custom class name", () => {
    render(
      <SecurityResourcesWidget {...defaultProps} className="custom-class" />
    );

    // Check if the class is applied to the component
    const widgetElement = screen.getByTestId("security-resources-widget");
    expect(widgetElement).toHaveClass("custom-class");
  });

  it("displays current security levels", () => {
    render(<SecurityResourcesWidget {...defaultProps} />);

    // Check if the component shows the selected security levels
    expect(screen.getByText("Integrity (Moderate)")).toBeInTheDocument();
  });
});
