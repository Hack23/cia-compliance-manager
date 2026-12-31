/**
 * Compliance Status Validation Test
 *
 * This test verifies that the compliance status widget correctly displays
 * compliance information based on different security level settings.
 * It has been updated to use more robust selectors and validation techniques.
 */
import { SECURITY_LEVELS } from "../../support/constants";

describe("Compliance Status Validation", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.ensureAppLoaded();
    cy.viewport(1280, 800);
  });

  it("accurately reflects compliance status based on security levels", () => {
    // Reduced to 2 critical scenarios (low and high) - moderate is covered by beforeEach in other tests
    const complianceScenarios = [
      {
        levels: [SECURITY_LEVELS.LOW, SECURITY_LEVELS.LOW, SECURITY_LEVELS.LOW],
        expectedTextPatterns: [
          /minimal|basic|non-compliant|low|partial|warning|caution/i,
          /compliance|status|level|security/i,
        ],
        name: "low-security",
      },
      {
        levels: [
          SECURITY_LEVELS.HIGH,
          SECURITY_LEVELS.HIGH,
          SECURITY_LEVELS.HIGH,
        ],
        expectedTextPatterns: [
          /compliant|meets requirements|high|full|complete|standard|advanced/i,
          /compliance|status|framework|requirement/i,
        ],
        name: "high-security",
      },
    ];

    // Test each scenario with better error handling
    complianceScenarios.forEach((scenario, index) => {
      cy.log(`Testing compliance scenario ${index + 1}: ${scenario.name}`);

      // More reliable way to set security levels
      cy.setSecurityLevels(...scenario.levels);

      // Take screenshot for debugging (only 2 screenshots now instead of 6)
      cy.screenshot(`compliance-scenario-${scenario.name}`);

      // Retryable assertion (replaces the fixed wait + one-shot DOM read):
      // polls until every expected compliance pattern is present on the page
      cy.get("body").should(($body) => {
        const bodyText = $body.text();
        const missing = scenario.expectedTextPatterns.filter(
          (pattern) => !pattern.test(bodyText)
        );
        expect(
          missing.map((pattern) => String(pattern)),
          `missing compliance patterns for ${scenario.name}`
        ).to.have.length(0);
      });
      cy.log(
        `✓ Found all expected compliance patterns for ${scenario.name}`
      );
    });
  });

  it("verifies compliance framework details visibility", () => {
    // Set high security to maximize framework visibility
    cy.setSecurityLevels(
      SECURITY_LEVELS.HIGH,
      SECURITY_LEVELS.HIGH,
      SECURITY_LEVELS.HIGH
    );
    // Look for compliance-related elements using multiple selectors
    const complianceSelectors = [
      '[data-testid*="compliance"]',
      '[class*="compliance"]',
      '[data-testid*="framework"]',
      '[class*="framework"]',
    ].join(", ");

    // Retryable guard instead of a fixed wait: poll until compliance
    // elements render, then inspect/click within the .then below
    cy.get(complianceSelectors).should("exist");

    cy.get("body").then(($body) => {
      if ($body.find(complianceSelectors).length > 0) {
        cy.get(complianceSelectors).first().scrollIntoView();
        
        // Try to find clickable items
        const clickableSelectors = [
          '[data-testid*="framework"] button',
          '[data-testid*="framework"] a',
          '[class*="framework"] button',
          '[class*="framework"] a',
          'li[class*="framework"]',
          'li[data-testid*="framework"]',
        ].join(", ");

        if ($body.find(clickableSelectors).length > 0) {
          cy.get(clickableSelectors).first().click({ force: true });
          cy.log("✓ Successfully clicked on framework item");
        } else {
          cy.log("⚠️ No clickable framework items found");
        }
      } else {
        cy.log("⚠️ No compliance elements found");
      }
    });
  });

  it("shows appropriate compliance frameworks based on security levels", () => {
    // Set high security to see maximum frameworks
    cy.setSecurityLevels(
      SECURITY_LEVELS.HIGH,
      SECURITY_LEVELS.HIGH,
      SECURITY_LEVELS.HIGH
    );
    // Look for compliance frameworks section. The retryable .should
    // re-runs the extraction until the assertion passes (or times out);
    // Cypress commands (cy.log) must not be invoked inside the callback,
    // so the discovered frameworks are stashed and logged afterwards.
    let discoveredFrameworks: string[] = [];
    cy.get("body").should(($body) => {
      // Define a regex pattern to identify framework elements
      const frameworkPattern = /([A-Z0-9]+\s*[A-Z0-9]*\s*[0-9-]*)/g;

      // Extract frameworks from the DOM text
      const bodyText = $body.text();
      const possibleFrameworks = bodyText.match(frameworkPattern) || [];

      // Filter to likely frameworks
      const frameworks = possibleFrameworks.filter(
        (f) => /^[A-Z0-9]{2,}/.test(f) && !f.includes("CIA") && f.length > 2
      );

      discoveredFrameworks = frameworks;

      // Verify we found some frameworks (retries until DOM settles)
      expect(frameworks.length).to.be.greaterThan(0);
    });
    cy.log(`Found ${discoveredFrameworks.length} compliance frameworks`);
    cy.log(`Frameworks: ${discoveredFrameworks.join(", ")}`);
  });
});
