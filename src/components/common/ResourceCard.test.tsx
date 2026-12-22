import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ResourceCard from "./ResourceCard";
import { SecurityResource } from "../../types/securityResources";

describe("ResourceCard Component", () => {
  const mockResource: SecurityResource = {
    id: "test-1",
    title: "Test Resource",
    description: "This is a test resource description",
    url: "https://example.com",
    type: "Guide",
    component: "availability",
    source: "NIST",
    level: "Moderate",
    tags: ["tag1", "tag2", "tag3"],
  };

  const accentCases: Array<{
    name: string;
    component: SecurityResource["component"];
    borderClass: string;
    badgeClass: string;
  }> = [
    {
      name: "confidentiality",
      component: "confidentiality",
      borderClass: "border-l-purple-500",
      badgeClass: "bg-purple-100",
    },
    {
      name: "integrity",
      component: "integrity",
      borderClass: "border-l-green-500",
      badgeClass: "bg-green-100",
    },
    {
      name: "availability",
      component: "availability",
      borderClass: "border-l-blue-500",
      badgeClass: "bg-blue-100",
    },
    {
      name: "general",
      component: undefined,
      borderClass: "border-l-gray-300",
      badgeClass: "bg-gray-100",
    },
  ];

  it("renders without crashing", () => {
    render(<ResourceCard resource={mockResource} />);

    expect(screen.getByTestId("resource-item")).toBeInTheDocument();
    expect(screen.getByText("Test Resource")).toBeInTheDocument();
  });

  it("displays resource title", () => {
    render(<ResourceCard resource={mockResource} />);

    expect(screen.getByText("Test Resource")).toBeInTheDocument();
  });

  it("displays resource description", () => {
    render(<ResourceCard resource={mockResource} />);

    if (mockResource.description) {
      expect(screen.getByText(mockResource.description)).toBeInTheDocument();
    }
  });

  it("displays resource type", () => {
    render(<ResourceCard resource={mockResource} />);

    expect(screen.getByText("Guide")).toBeInTheDocument();
  });

  it("displays component information when available", () => {
    render(<ResourceCard resource={mockResource} />);

    expect(screen.getByText(/Component: availability/i)).toBeInTheDocument();
  });

  it("displays source information when available", () => {
    render(<ResourceCard resource={mockResource} />);

    expect(screen.getByText(/Source: NIST/i)).toBeInTheDocument();
  });

  it("displays level information when available", () => {
    render(<ResourceCard resource={mockResource} />);

    expect(screen.getByText(/Level: Moderate/i)).toBeInTheDocument();
  });

  it("displays all tags", () => {
    render(<ResourceCard resource={mockResource} />);

    mockResource.tags?.forEach((tag) => {
      expect(screen.getByText(tag)).toBeInTheDocument();
    });
  });

  it("limits visible tags and shows overflow count", () => {
    render(
      <ResourceCard
        resource={{
          ...mockResource,
          tags: ["tag1", "tag2", "tag3", "tag4", "tag5"],
        }}
      />
    );

    expect(screen.getByText("tag1")).toBeInTheDocument();
    expect(screen.getByText("tag2")).toBeInTheDocument();
    expect(screen.getByText("tag3")).toBeInTheDocument();
    expect(screen.queryByText("tag4")).not.toBeInTheDocument();
    expect(screen.queryByText("tag5")).not.toBeInTheDocument();
    expect(screen.getByText("+2")).toBeInTheDocument();
  });

  it.each(accentCases)("applies $name accent classes", ({ component, borderClass, badgeClass }) => {
    const testId = `resource-${component ?? "general"}`;
    render(
      <ResourceCard
        resource={{ ...mockResource, component }}
        testId={testId}
      />
    );

    const card = screen.getByTestId(testId);
    expect(card).toHaveClass(borderClass);
    expect(screen.getByText("Guide")).toHaveClass(badgeClass);
  });

  it("links to the resource in a new tab", () => {
    render(<ResourceCard resource={mockResource} />);

    const link = screen.getByRole("link", { name: /Test Resource.*opens in a new tab/i });
    expect(link).toHaveAttribute("href", mockResource.url);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("shows long descriptions in full", () => {
    const description = "a".repeat(150);
    render(<ResourceCard resource={{ ...mockResource, description }} />);

    expect(screen.getByText(description)).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<ResourceCard resource={mockResource} className="custom-class" />);

    const card = screen.getByTestId("resource-item");
    expect(card.className).toContain("custom-class");
  });

  it("uses custom testId when provided", () => {
    render(<ResourceCard resource={mockResource} testId="custom-test-id" />);

    expect(screen.getByTestId("custom-test-id")).toBeInTheDocument();
  });

  it("handles missing description gracefully", () => {
    const resourceWithoutDesc: SecurityResource = {
      ...mockResource,
      description: undefined,
    };

    render(<ResourceCard resource={resourceWithoutDesc} />);

    expect(screen.getByTestId("resource-item")).toBeInTheDocument();
  });

  it("handles empty description", () => {
    const resourceWithEmptyDesc: SecurityResource = {
      ...mockResource,
      description: "",
    };

    render(<ResourceCard resource={resourceWithEmptyDesc} />);

    expect(screen.getByTestId("resource-item")).toBeInTheDocument();
  });

  it("displays General type when type is missing", () => {
    const resourceWithoutType: SecurityResource = {
      ...mockResource,
      type: undefined,
    };

    render(<ResourceCard resource={resourceWithoutType} />);

    expect(screen.getByText("General")).toBeInTheDocument();
  });

  it("does not display component info when not available", () => {
    const resourceWithoutComponent: SecurityResource = {
      ...mockResource,
      component: undefined,
    };

    render(<ResourceCard resource={resourceWithoutComponent} />);

    expect(screen.queryByText(/Component:/)).not.toBeInTheDocument();
  });

  it("does not display source info when not available", () => {
    const resourceWithoutSource: SecurityResource = {
      ...mockResource,
      source: undefined,
    };

    render(<ResourceCard resource={resourceWithoutSource} />);

    expect(screen.queryByText(/Source:/)).not.toBeInTheDocument();
  });

  it("does not display level info when not available", () => {
    const resourceWithoutLevel: SecurityResource = {
      ...mockResource,
      level: undefined,
    };

    render(<ResourceCard resource={resourceWithoutLevel} />);

    expect(screen.queryByText(/Level:/)).not.toBeInTheDocument();
  });

  it("handles resources without tags", () => {
    const resourceWithoutTags: SecurityResource = {
      ...mockResource,
      tags: undefined,
    };

    render(<ResourceCard resource={resourceWithoutTags} />);

    expect(screen.getByTestId("resource-item")).toBeInTheDocument();
  });

  it("handles resources with empty tags array", () => {
    const resourceWithEmptyTags: SecurityResource = {
      ...mockResource,
      tags: [],
    };

    render(<ResourceCard resource={resourceWithEmptyTags} />);

    expect(screen.getByTestId("resource-item")).toBeInTheDocument();
  });

  it("reads the component from type and formats data keys", () => {
    render(
      <ResourceCard
        resource={{ ...mockResource, component: undefined, type: "integrity", tags: ["data_protection"] }}
      />
    );

    expect(screen.getByText("Integrity")).toHaveClass("bg-green-100");
    expect(screen.getByText("data protection")).toBeInTheDocument();
  });
});
