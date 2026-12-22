import {
  Chart,
  RadarController,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
} from "chart.js";
import type { ChartOptions } from "chart.js";
import React, { useEffect, useRef, useState } from "react";
import { CHART_TEST_IDS } from "../../constants/testIds";
import type { SecurityLevel } from "../../types/cia";
import { getSecurityLevelValue } from "../../utils/securityLevelUtils";

const isRadarRegistered = Chart.overrides.radar !== undefined;
if (!isRadarRegistered) {
  Chart.register(
    RadarController,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    CategoryScale
  );
}

/** Level names indexed by security level value. */
const LEVEL_LABELS = ["None", "Low", "Moderate", "High", "Very High"] as const;

/** Canvas colors per theme; canvas cannot use CSS classes. */
const CHART_COLORS = {
  light: {
    fill: "rgba(37, 99, 235, 0.2)",
    line: "#2563eb",
    grid: "rgba(15, 23, 42, 0.18)",
    text: "#334155",
  },
  dark: {
    fill: "rgba(147, 197, 253, 0.25)",
    line: "#93c5fd",
    grid: "rgba(255, 255, 255, 0.25)",
    text: "#e2e8f0",
  },
} as const;

function isDarkTheme(): boolean {
  return document.documentElement.classList.contains("dark");
}

/**
 * Track the theme class on the root element.
 */
function useIsDarkTheme(): boolean {
  const [isDark, setIsDark] = useState(isDarkTheme);

  useEffect(() => {
    const observer = new MutationObserver(() => setIsDark(isDarkTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

/**
 * Build the Chart.js options for the current theme.
 */
function getChartOptions(isDark: boolean): ChartOptions<"radar"> {
  const colors = isDark ? CHART_COLORS.dark : CHART_COLORS.light;
  const reduceMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  return {
    responsive: true,
    maintainAspectRatio: false,
    ...(reduceMotion && { animation: false as const }),
    scales: {
      r: {
        min: 0,
        max: 4,
        beginAtZero: true,
        angleLines: { color: colors.grid },
        grid: { color: colors.grid },
        pointLabels: { color: colors.text, font: { size: 12, weight: 600 } },
        // One ring per level. Points would cover ring labels, so the levels
        // are listed below the chart instead.
        ticks: { display: false, stepSize: 1 },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.label}: ${LEVEL_LABELS[Number(context.raw)] ?? ""}`,
        },
      },
    },
  };
}

/**
 * Props for the RadarChart component
 */
interface RadarChartProps {
  /** Current availability security level */
  availabilityLevel: string;
  /** Current integrity security level */
  integrityLevel: string;
  /** Current confidentiality security level */
  confidentialityLevel: string;
  /** Additional CSS class names */
  className?: string;
  /** Test ID for automated testing */
  testId?: string;
}

/**
 * Radar chart visualization of the CIA security triad
 *
 * ## Business Perspective
 *
 * Provides an intuitive visual representation of the security posture
 * across all three CIA triad dimensions, enabling at-a-glance assessment
 * of security balance and identifying areas needing improvement. 📊
 *
 * @example
 * ```tsx
 * <RadarChart
 *   availabilityLevel="High"
 *   integrityLevel="Moderate"
 *   confidentialityLevel="Very High"
 * />
 * ```
 */
const RadarChart: React.FC<RadarChartProps> = ({
  availabilityLevel,
  integrityLevel,
  confidentialityLevel,
  className = "",
  testId = CHART_TEST_IDS.RADAR_CHART,
}) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const isDark = useIsDarkTheme();

  const values = [
    {
      label: "Confidentiality",
      level: confidentialityLevel || "None",
      testId: CHART_TEST_IDS.RADAR_CONFIDENTIALITY_VALUE,
    },
    {
      label: "Integrity",
      level: integrityLevel || "None",
      testId: CHART_TEST_IDS.RADAR_INTEGRITY_VALUE,
    },
    {
      label: "Availability",
      level: availabilityLevel || "None",
      testId: CHART_TEST_IDS.RADAR_AVAILABILITY_VALUE,
    },
  ];

  useEffect(() => {
    const context = chartRef.current?.getContext("2d");
    if (!context) {
      setRenderError("Could not get canvas context");
      return undefined;
    }

    const colors = isDark ? CHART_COLORS.dark : CHART_COLORS.light;
    let chart: Chart<"radar", number[], string>;
    try {
      chart = new Chart(context, {
        type: "radar",
        data: {
          labels: ["Confidentiality", "Integrity", "Availability"],
          datasets: [
            {
              label: "Security Profile",
              data: [
                confidentialityLevel,
                integrityLevel,
                availabilityLevel,
              ].map((level) => getSecurityLevelValue(level as SecurityLevel)),
              backgroundColor: colors.fill,
              borderColor: colors.line,
              borderWidth: 2,
              pointBackgroundColor: colors.line,
              pointRadius: 4,
            },
          ],
        },
        options: getChartOptions(isDark),
      });
    } catch (error) {
      setRenderError(error instanceof Error ? error.message : String(error));
      return undefined;
    }

    setRenderError(null);
    const handleResize = (): void => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.destroy();
    };
  }, [availabilityLevel, integrityLevel, confidentialityLevel, isDark]);

  const summary = values
    .map(({ label, level }) => `${label} ${level}`)
    .join(", ");

  return (
    <div
      className={`radar-chart-container ${className}`.trim()}
      data-testid={`${testId}-container`}
    >
      {renderError && (
        <p
          role="alert"
          data-testid={`${testId}-error`}
          className="text-body text-error-dark dark:text-error-light"
        >
          Error loading chart: {renderError}
        </p>
      )}
      <div className="radar-chart-canvas" hidden={renderError !== null}>
        <canvas
          ref={chartRef}
          role="img"
          aria-label={`Radar chart of security levels: ${summary}`}
          data-testid={testId}
        />
      </div>
      <dl className="radar-values mt-sm flex flex-wrap justify-center gap-x-md gap-y-xs text-caption text-gray-700 dark:text-gray-300">
        {values.map(({ label, level, testId: valueTestId }) => (
          <div key={label} className="flex gap-xs">
            <dt>{label}:</dt>
            <dd className="font-semibold" data-testid={valueTestId}>
              {level}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default RadarChart;
