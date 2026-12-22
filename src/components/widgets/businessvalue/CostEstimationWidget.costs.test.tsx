import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { COST_ESTIMATION_WIDGET_IDS } from "../../../constants/testIds";
import CostEstimationWidget from "./CostEstimationWidget";

const { getComponentDetails } = vi.hoisted(() => ({
  getComponentDetails: vi.fn(),
}));

vi.mock("../../../hooks/useCIAContentService", () => ({
  useCIAContentService: () => ({
    ciaContentService: { getComponentDetails },
    error: null,
    isLoading: false,
  }),
}));

const renderWidget = (): void => {
  render(
    <CostEstimationWidget
      availabilityLevel="Low"
      integrityLevel="Very High"
      confidentialityLevel="Moderate"
    />
  );
};

const getAmount = (id: string): number =>
  Number(
    screen
      .getByTestId(COST_ESTIMATION_WIDGET_IDS.label(id))
      .textContent?.replace(/[^\d]/g, "")
  );

describe("CostEstimationWidget costs", () => {
  beforeEach(() => {
    getComponentDetails.mockReset();
  });

  it("shows a total equal to upfront plus ongoing cost", () => {
    renderWidget();

    expect(getAmount("total")).toBeGreaterThan(0);
    expect(getAmount("total")).toBe(getAmount("capex") + getAmount("opex"));
  });

  it("shows each component by name with its level", () => {
    renderWidget();

    expect(screen.getByRole("heading", { name: "Integrity" })).toBeInTheDocument();
    expect(
      screen.getByTestId(COST_ESTIMATION_WIDGET_IDS.label("int-level"))
    ).toHaveTextContent("Very High");
    expect(screen.getByText(/2 implementation, 1.2 maintenance/)).toBeInTheDocument();
  });

  it.each([
    ["service data", { expertiseRequired: ["Custom skill"] }, "Custom skill"],
    ["a single skill", { expertiseRequired: "One skill" }, "One skill"],
    ["defaults without data", null, "Formal verification"],
    ["defaults for malformed data", { expertiseRequired: [1] }, "Formal verification"],
  ])("lists expertise for the highest component from %s", (_name, details, skill) => {
    getComponentDetails.mockReturnValue(details);
    renderWidget();

    expect(getComponentDetails).toHaveBeenCalledWith("integrity", "Very High");
    const section = screen.getByRole("region", { name: "Expertise Needed" });
    expect(within(section).getByText(skill)).toBeInTheDocument();
  });

  it("lists default expertise when the service throws", () => {
    getComponentDetails.mockImplementation(() => {
      throw new Error("Service down");
    });
    renderWidget();

    expect(screen.getByText("Formal verification")).toBeInTheDocument();
  });
});
