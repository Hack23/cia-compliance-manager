import React, { useCallback, useEffect, lazy, Suspense, useMemo } from "react";
import KeyboardShortcutHelp from "../components/common/KeyboardShortcutHelp";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import WidgetErrorBoundary from "../components/common/WidgetErrorBoundary";
import SecurityLevelWidget from "../components/widgets/assessmentcenter/SecurityLevelWidget";
import { APP_TEST_IDS, UI_TEXT } from "../constants";
import { KEYBOARD_SHORTCUTS } from "../constants/keyboardShortcuts";
import { useKeyboardShortcutContext } from "../contexts/KeyboardShortcutContext";
import { useLocalStorage, SecurityLevelState, isSecurityLevelState } from "../hooks";
import { useKeyboardShortcuts } from "../hooks/useKeyboardShortcuts";
import type { CIAComponent, SecurityLevel } from "../types/cia";
import type { ShortcutMap } from "../types/keyboard";
import logger from "../utils/logger";
import { cn } from "../utils/tailwindClassHelpers";

/** Props every dashboard widget accepts. */
interface DashboardWidgetProps {
  availabilityLevel: SecurityLevel;
  integrityLevel: SecurityLevel;
  confidentialityLevel: SecurityLevel;
  testId?: string;
}

/** Widgets after the level selector, in display order and loaded on demand. */
const LAZY_WIDGETS: readonly {
  id: string;
  name: string;
  Widget: React.ComponentType<DashboardWidgetProps>;
}[] = [
  {
    id: "business-impact",
    name: "Business Impact Analysis",
    Widget: lazy(
      () => import("../components/widgets/assessmentcenter/BusinessImpactAnalysisWidget")
    ),
  },
  {
    id: "security-summary",
    name: "Security Summary",
    Widget: lazy(
      () => import("../components/widgets/assessmentcenter/SecuritySummaryWidget")
    ),
  },
  {
    id: "value-creation",
    name: "Value Creation",
    Widget: lazy(
      () => import("../components/widgets/businessvalue/ValueCreationWidget")
    ),
  },
  {
    id: "cost-estimation",
    name: "Cost Estimation",
    Widget: lazy(
      () => import("../components/widgets/businessvalue/CostEstimationWidget")
    ),
  },
  {
    id: "compliance-status",
    name: "Compliance Status",
    Widget: lazy(
      () => import("../components/widgets/businessvalue/ComplianceStatusWidget")
    ),
  },
  {
    id: "confidentiality-impact",
    name: "Confidentiality Impact",
    Widget: lazy(
      () => import("../components/widgets/impactanalysis/ConfidentialityImpactWidget")
    ),
  },
  {
    id: "integrity-impact",
    name: "Integrity Impact",
    Widget: lazy(
      () => import("../components/widgets/impactanalysis/IntegrityImpactWidget")
    ),
  },
  {
    id: "availability-impact",
    name: "Availability Impact",
    Widget: lazy(
      () => import("../components/widgets/impactanalysis/AvailabilityImpactWidget")
    ),
  },
  {
    id: "technical-details",
    name: "Technical Details",
    Widget: lazy(
      () => import("../components/widgets/implementationguide/TechnicalDetailsWidget")
    ),
  },
  {
    id: "security-visualization",
    name: "Security Visualization",
    Widget: lazy(
      () => import("../components/widgets/implementationguide/SecurityVisualizationWidget")
    ),
  },
  {
    id: "security-resources",
    name: "Security Resources",
    Widget: lazy(
      () => import("../components/widgets/implementationguide/SecurityResourcesWidget")
    ),
  },
];

const PROJECT_LINKS = [
  {
    label: "Source",
    href: "https://github.com/Hack23/cia-compliance-manager",
    testId: APP_TEST_IDS.SOURCE_LINK,
  },
  {
    label: "Docs",
    href: "https://www.hack23.com/cia-compliance-manager-features.html",
    testId: APP_TEST_IDS.DOCS_LINK,
  },
  {
    label: "Hack23",
    href: "https://hack23.com/",
    testId: APP_TEST_IDS.AUTHOR_LINK,
  },
] as const;

const HEADER_CONTROL_CLASSES =
  "inline-flex min-h-11 items-center rounded-md px-sm text-body font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800";

const handleWidgetError = (error: Error, errorInfo: React.ErrorInfo): void => {
  logger.error("Widget error caught by error boundary", { error, errorInfo });
};

interface DashboardCellProps {
  id: string;
  name: string;
  children: React.ReactNode;
}

/**
 * Grid cell that isolates one widget: a failed render or download shows an
 * error in the cell and leaves the rest of the dashboard working.
 */
const DashboardCell: React.FC<DashboardCellProps> = ({ id, name, children }) => (
  <div className="grid-widget-container">
    <WidgetErrorBoundary widgetName={name} onError={handleWidgetError}>
      <Suspense
        fallback={
          <LoadingSkeleton
            lines={5}
            className="rounded-lg border bg-white p-lg dark:bg-gray-800"
            testId={`loading-${id}`}
          />
        }
      >
        {children}
      </Suspense>
    </WidgetErrorBoundary>
  </div>
);

/**
 * Main application component for CIA Classification
 *
 * ## Business Perspective
 *
 * This component serves as the central state manager for security levels
 * across the application, ensuring consistent security posture visualization
 * and providing a unified user experience for security professionals. 🔒
 */
const DEFAULT_SECURITY_LEVELS: SecurityLevelState = {
  availability: "Moderate",
  integrity: "Moderate",
  confidentiality: "Moderate",
};

const CIAClassificationApp: React.FC = () => {
  const { showHelp, setShowHelp } = useKeyboardShortcutContext();

  // Single source of truth for security levels: useLocalStorage owns the
  // state and handles persistence + cross-tab storage events itself.
  //
  // (Previously the app mirrored this state in a second hook and synced the
  // pair with two effects — persist levels->savedLevels and adopt
  // savedLevels->levels. That formed a feedback loop: on any change, the
  // adopt effect fired with the not-yet-updated savedLevels and reverted
  // the in-flight change, then the persist effect echoed back, oscillating
  // until one side won. Rapid successive select changes lost updates.)
  const [levels, setStoredLevels] = useLocalStorage(
    "securityLevels",
    DEFAULT_SECURITY_LEVELS,
    isSecurityLevelState
  );

  const setLevel = useCallback(
    (component: CIAComponent, level: SecurityLevel) => {
      setStoredLevels((prev) => ({ ...prev, [component]: level }));
    },
    [setStoredLevels]
  );

  const defaultDarkMode =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", defaultDarkMode);

  useEffect(() => {
    logger.debug("Security levels initialized", {
      availability: levels.availability,
      integrity: levels.integrity,
      confidentiality: levels.confidentiality,
    });
  }, [levels]);

  const handleAvailabilityChange = useCallback(
    (level: SecurityLevel) => {
      logger.debug("Setting availability level", { level });
      setLevel("availability", level);
    },
    [setLevel]
  );

  const handleIntegrityChange = useCallback(
    (level: SecurityLevel) => {
      logger.debug("Setting integrity level", { level });
      setLevel("integrity", level);
    },
    [setLevel]
  );

  const handleConfidentialityChange = useCallback(
    (level: SecurityLevel) => {
      logger.debug("Setting confidentiality level", { level });
      setLevel("confidentiality", level);
    },
    [setLevel]
  );

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const shortcuts: ShortcutMap = useMemo(() => ({
    [KEYBOARD_SHORTCUTS.SHOW_HELP.id]: {
      ...KEYBOARD_SHORTCUTS.SHOW_HELP,
      handler: () => setShowHelp(true),
    },
    [KEYBOARD_SHORTCUTS.SHOW_HELP_ALT.id]: {
      ...KEYBOARD_SHORTCUTS.SHOW_HELP_ALT,
      handler: () => setShowHelp(true),
    },
  }), [setShowHelp]);
  
  useKeyboardShortcuts({
    shortcuts,
    enabled: true,
    preventDefault: true,
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  const levelProps = {
    availabilityLevel: levels.availability,
    integrityLevel: levels.integrity,
    confidentialityLevel: levels.confidentiality,
  };

  return (
    <div className="min-h-screen">
      <a href="#dashboard" className="skip-link">
        Skip to dashboard
      </a>

      <header className="app-header flex flex-wrap items-center justify-between gap-x-lg px-lg py-xs">
        <div className="flex items-center gap-sm">
          <img
            src="./icon-192.png"
            alt=""
            className="h-8 w-8 object-contain"
            data-testid={APP_TEST_IDS.APP_LOGO}
          />
          <h1
            data-testid={APP_TEST_IDS.APP_TITLE}
            className="text-body-lg font-semibold"
          >
            {UI_TEXT.APP_TITLE}
          </h1>
          <span
            className="text-caption text-gray-600 dark:text-gray-400"
            data-testid={APP_TEST_IDS.APP_VERSION}
          >
            v{APP_VERSION}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-sm">
          <nav aria-label="Project links" className="flex items-center">
            {PROJECT_LINKS.map(({ label, href, testId }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={HEADER_CONTROL_CLASSES}
                data-testid={testId}
              >
                {label}{" "}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setShowHelp(true)}
            className={cn(HEADER_CONTROL_CLASSES, "max-md:hidden")}
            title="Keyboard Shortcuts (? or Ctrl+/)"
            data-testid={APP_TEST_IDS.KEYBOARD_SHORTCUTS_BUTTON}
          >
            ⌨️ Shortcuts
          </button>
          <button
            type="button"
            onClick={toggleDarkMode}
            className={cn(HEADER_CONTROL_CLASSES, "border")}
            title={`Switch to ${darkMode ? "light" : "dark"} theme`}
            data-testid={APP_TEST_IDS.THEME_TOGGLE}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </header>

      <main id="dashboard" tabIndex={-1} className="focus:outline-none">
        <div
          data-testid={APP_TEST_IDS.DASHBOARD_GRID}
          className="dashboard-grid-container"
        >
          <DashboardCell id="security-level" name="Security Level">
            <SecurityLevelWidget
              {...levelProps}
              onAvailabilityChange={handleAvailabilityChange}
              onIntegrityChange={handleIntegrityChange}
              onConfidentialityChange={handleConfidentialityChange}
              testId="widget-security-level"
            />
          </DashboardCell>

          {LAZY_WIDGETS.map(({ id, name, Widget }) => (
            <DashboardCell key={id} id={id} name={name}>
              <Widget {...levelProps} testId={`widget-${id}`} />
            </DashboardCell>
          ))}
        </div>
      </main>

      <KeyboardShortcutHelp
        isOpen={showHelp}
        onClose={() => setShowHelp(false)}
        shortcuts={shortcuts}
      />
    </div>
  );
};

export default CIAClassificationApp;
