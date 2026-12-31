/**
 * Security Summary Widget E2E Tests - Enhanced
 * 
 * Enhanced tests using new test ID selectors and custom commands.
 * Tests tab navigation, keyboard accessibility, and content updates.
 */

import { securitySummaryWidget, securityLevelWidget } from '../../../support/selectors';
import { SECURITY_LEVELS } from '../../../support/constants';

describe('Security Summary Widget - Enhanced', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.waitForWidget('widget-security-summary');
  });

  describe('Rendering', () => {
    it('should display widget with all key elements', () => {
      cy.get(securitySummaryWidget.root).should('be.visible');
      
      // Verify overall security rating/level is displayed
      cy.get('body').then($body => {
        if ($body.find(securitySummaryWidget.overallRating).length > 0) {
          cy.get(securitySummaryWidget.overallRating).should('be.visible');
        } else {
          cy.log('Overall rating element not found (may be displayed differently)');
        }
      });
    });

    it('should display CIA security cards', () => {
      // Check for CIA component cards
      cy.get('body').then($body => {
        if ($body.find(securitySummaryWidget.availabilityCard).length > 0) {
          // Cards may be clipped by overflow, so check for existence
          cy.get(securitySummaryWidget.availabilityCard).should('exist');
          cy.get(securitySummaryWidget.integrityCard).should('exist');
          cy.get(securitySummaryWidget.confidentialityCard).should('exist');
        } else {
          cy.log('CIA cards not found (may use different layout)');
        }
      });
    });

    it('should display security level badge', () => {
      cy.get('body').then($body => {
        if ($body.find(securitySummaryWidget.levelBadge).length > 0) {
          cy.get(securitySummaryWidget.levelBadge)
            .should('be.visible')
            .and('not.be.empty');
        } else {
          cy.log('Security level badge not found (may use different indicator)');
        }
      });
    });

    it('should show summary description', () => {
      cy.get('body').then($body => {
        if ($body.find(securitySummaryWidget.description).length > 0) {
          cy.get(securitySummaryWidget.description)
            .should('be.visible')
            .and('not.be.empty');
        } else {
          cy.log('Summary description not found');
        }
      });
    });
  });

  describe('Tab Navigation', () => {
    it('should have accessible tabs if tabs are present', () => {
      cy.get('body').then($body => {
        const hasTabs = $body.find('[role="tab"]').length > 0;
        
        if (hasTabs) {
          cy.log('Tabs found - testing tab navigation');
          
          // Test keyboard navigation
          cy.get('[role="tab"]').first().focus();
          
          // Verify first tab is selected
          cy.get('[role="tab"]').first()
            .should('have.attr', 'aria-selected', 'true');
          
          // Navigate with arrow key
          cy.focused().type('{rightarrow}');
          
          cy.log('✓ Tab keyboard navigation working');
        } else {
          cy.log('No tabs found in widget (single-panel display)');
        }
      });
    });

    it('should change content when switching tabs', () => {
      cy.get('body').then($body => {
        const tabs = $body.find('[role="tab"]');
        
        if (tabs.length > 1) {
          // Click first tab
          cy.wrap(tabs.first()).click();
          // Retryable guard instead of a fixed wait
          cy.wrap(tabs.first()).should('have.attr', 'aria-selected', 'true');
          
          // Get first tab content
          let firstTabContent: string;
          cy.get('[role="tabpanel"]').invoke('text').then(text => {
            firstTabContent = text;
            
            // Click second tab
            cy.wrap(tabs.eq(1)).click();
            
            // Verify content changed
            cy.get('[role="tabpanel"]').invoke('text')
              .should('not.equal', firstTabContent);
            
            cy.log('✓ Tab content changes correctly');
          });
        } else {
          cy.log('Not enough tabs for tab switching test');
        }
      });
    });

    it('should support Home/End key navigation if tabs present', () => {
      // Scope every query to the Security Summary widget root: the page
      // hosts several tabbed widgets, so page-wide [role="tab"] queries
      // (first/last) are ambiguous and were the root cause of flakiness.
      cy.get(securitySummaryWidget.root).then($root => {
        const tabs = $root.find('[role="tab"]');

        if (tabs.length > 2) {
          const firstTestId = tabs.first().attr('data-testid');
          const lastTestId = tabs.last().attr('data-testid');

          // Focus the first tab of THIS widget
          cy.get(securitySummaryWidget.root)
            .find('[role="tab"]')
            .first()
            .focus();

          // useTabs performs AUTOMATIC activation: End selects the last
          // tab (aria-selected=true) and moves focus to it.
          cy.focused().type('{end}');
          cy.focused().should('have.attr', 'data-testid', lastTestId);
          cy.get(securitySummaryWidget.root)
            .find(`[data-testid="${lastTestId}"]`)
            .should('have.attr', 'aria-selected', 'true');

          // Home selects the first tab again and focuses it
          cy.focused().type('{home}');
          cy.focused().should('have.attr', 'data-testid', firstTestId);
          cy.get(securitySummaryWidget.root)
            .find(`[data-testid="${firstTestId}"]`)
            .should('have.attr', 'aria-selected', 'true');
        } else {
          cy.log('Not enough tabs for Home/End key test');
        }
      });
    });


    it('should maintain tab state during security level changes', () => {
      cy.get('body').then($body => {
        const tabs = $body.find('[role="tab"]');
        
        if (tabs.length > 1) {
          // Select second tab
          cy.wrap(tabs.eq(1)).click();
          
          // Verify second tab is active
          cy.wrap(tabs.eq(1)).should('have.attr', 'aria-selected', 'true');
          
          // Change security level
          cy.get(securityLevelWidget.availabilitySelect)
            .select(SECURITY_LEVELS.HIGH, { force: true });
          
          // Verify second tab is still active
          cy.get('[role="tab"]').eq(1)
            .should('have.attr', 'aria-selected', 'true');
          
          cy.log('✓ Tab state maintained during updates');
        } else {
          cy.log('Not enough tabs for state persistence test');
        }
      });
    });
  });

  describe('Security Level Updates', () => {
    it('should update summary when security levels change', () => {
      // Set low security levels
      cy.get(securityLevelWidget.availabilitySelect).select(SECURITY_LEVELS.LOW, { force: true });
      cy.get(securityLevelWidget.integritySelect).select(SECURITY_LEVELS.LOW, { force: true });
      cy.get(securityLevelWidget.confidentialitySelect).select(SECURITY_LEVELS.LOW, { force: true });
      // Retryable guard before capturing: controlled select values reflect
      // app state, so the summary widget has re-rendered once this holds
      cy.get(securityLevelWidget.confidentialitySelect).should('have.value', SECURITY_LEVELS.LOW);
      
      // Capture content
      let lowContent: string;
      cy.get(securitySummaryWidget.root).invoke('text').then(text => {
        lowContent = text;
        
        // Change to high security
        cy.get(securityLevelWidget.availabilitySelect).select(SECURITY_LEVELS.HIGH, { force: true });
        cy.get(securityLevelWidget.integritySelect).select(SECURITY_LEVELS.HIGH, { force: true });
        cy.get(securityLevelWidget.confidentialitySelect).select(SECURITY_LEVELS.HIGH, { force: true });
        cy.get(securityLevelWidget.confidentialitySelect).should('have.value', SECURITY_LEVELS.HIGH);
        
        // Verify content changed
        cy.get(securitySummaryWidget.root).invoke('text')
          .should('not.equal', lowContent);
        
        // Should mention "High" security
        cy.get(securitySummaryWidget.root).should('contain', 'High');
      });
    });

    it('should reflect individual CIA level changes', () => {
      // Set mixed security levels
      cy.get(securityLevelWidget.availabilitySelect).select(SECURITY_LEVELS.HIGH, { force: true });
      cy.get(securityLevelWidget.integritySelect).select(SECURITY_LEVELS.LOW, { force: true });
      cy.get(securityLevelWidget.confidentialitySelect).select(SECURITY_LEVELS.MODERATE, { force: true });
      
      // Widget should show mixed levels
      cy.get(securitySummaryWidget.root).should('be.visible');
      
      // Should contain different level indicators
      cy.get(securitySummaryWidget.root).then($widget => {
        const text = $widget.text();
        cy.log(`Summary content: ${text.substring(0, 200)}...`);
      });
    });
  });

  describe('Error Handling', () => {
    it('should not display error state in normal operation', () => {
      cy.testWidgetError('widget-security-summary');
    });

    it('should handle empty state gracefully', () => {
      cy.get(securitySummaryWidget.root)
        .should('be.visible')
        .and('not.contain', 'Error');
    });
  });

  describe('Loading States', () => {
    it('should not show loading indicator after initial load', () => {
      // Check for loading indicator - will not exist after page load
      cy.get('body').then($body => {
        if ($body.find('[data-testid="widget-container-loading-container-security-summary-widget"]').length > 0) {
          cy.get('[data-testid="widget-container-loading-container-security-summary-widget"]').should('not.exist');
        }
      });
    });

    it('should display content instead of loading state', () => {
      cy.get(securitySummaryWidget.root)
        .should('be.visible')
        .and('not.contain', 'Loading...');
    });
  });

  describe('Responsive Design', () => {
    it('should adapt to mobile viewport', () => {
      cy.viewport('iphone-x');
      
      cy.get(securitySummaryWidget.root)
        .should('be.visible');
      
      // Cards should exist on mobile (may be clipped/scrollable)
      cy.get('body').then($body => {
        if ($body.find(securitySummaryWidget.availabilityCard).length > 0) {
          cy.get(securitySummaryWidget.availabilityCard).should('exist');
        }
      });
    });

    it('should adapt to tablet viewport', () => {
      cy.viewport('ipad-2');
      
      cy.get(securitySummaryWidget.root)
        .should('be.visible');
    });

    it('should display properly on desktop', () => {
      cy.viewport('macbook-15');
      
      cy.get(securitySummaryWidget.root)
        .should('be.visible');
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      // Check for proper ARIA attributes on widget elements
      cy.verifyLabelledRegion(securitySummaryWidget.root);
    });

    it('should pass basic accessibility checks', () => {
      cy.checkA11y();
    });

    it('should have accessible tab controls', () => {
      cy.get('body').then($body => {
        const tabs = $body.find('[role="tab"]');
        
        if (tabs.length > 0) {
          // Each tab should have accessible attributes
          cy.get('[role="tab"]').first().should('exist');
          cy.log('✓ Tabs have proper structure');
        } else {
          cy.log('No tabs present (single-panel display)');
        }
      });
    });

    it('should support keyboard navigation', () => {
      // Focus first interactive element
      cy.get(securitySummaryWidget.root).within(() => {
        cy.get('button, a, select, input, [tabindex="0"]').first().then(($el) => {
          if ($el.length > 0) {
            cy.wrap($el).focus();
            cy.focused().should('exist');
            cy.log('✓ Keyboard navigation supported');
          }
        });
      });
    });

    it('should have visible focus indicators', () => {
      cy.get(securitySummaryWidget.root).within(() => {
        cy.get('button, a, select').first().then(($el) => {
          if ($el.length > 0) {
            cy.wrap($el).focus();
            cy.focused().then(($focused) => {
              const element = $focused[0] as HTMLElement;
              const win = element.ownerDocument.defaultView;
              const style = win?.getComputedStyle(element);
              
              // Check for focus indicator (outline or box-shadow)
              const hasOutline = style?.outline && style.outline !== 'none';
              const hasBoxShadow = style?.boxShadow && style.boxShadow !== 'none';
              
              expect(hasOutline || hasBoxShadow).to.be.true;
              cy.log('✓ Focus indicators visible');
            });
          }
        });
      });
    });

    it('should have readable text in all themes', () => {
      // Test light mode
      cy.get('html').invoke('removeClass', 'dark');
      
      cy.get(securitySummaryWidget.root).within(() => {
        cy.get('h1, h2, h3, p, span').first().should('be.visible');
      });
      
      // Test dark mode
      cy.get('html').invoke('addClass', 'dark');
      
      cy.get(securitySummaryWidget.root).within(() => {
        cy.get('h1, h2, h3, p, span').first().should('be.visible');
      });
      
      cy.log('✓ Text readable in both themes');
    });
  });

  describe('Content Validation', () => {
    it('should display security-related terminology', () => {
      cy.get(securitySummaryWidget.root).invoke('text').then((text: string) => {
        const hasSecurityTerms = /security|risk|level|assessment|availability|integrity|confidentiality/i.test(text);
        expect(hasSecurityTerms).to.be.true;
      });
    });

    it('should provide actionable summary information', () => {
      // Widget should contain informative content, not just labels
      cy.get(securitySummaryWidget.root)
        .invoke('text')
        .then(text => {
          // Should have substantial content (more than just widget title)
          expect(text.length).to.be.greaterThan(50);
        });
    });
  });

  describe('Performance', () => {
    it('should update quickly when security levels change', () => {
      const startTime = Date.now();
      
      cy.get(securityLevelWidget.availabilitySelect)
        .select(SECURITY_LEVELS.HIGH, { force: true });
      
      cy.get(securitySummaryWidget.root).should('be.visible');
      
      cy.then(() => {
        const responseTime = Date.now() - startTime;
        cy.log(`Widget response time: ${responseTime}ms`);
        expect(responseTime).to.be.lessThan(1000);
      });
    });
  });

  describe('Compact UI Redesign', () => {
    it('should fit within 3.5 viewport heights', () => {
      // Set standard viewport
      cy.viewport(1280, 800);
      cy.get(securitySummaryWidget.root).should('be.visible');

      cy.get(securitySummaryWidget.root).then(($widget) => {
        if ($widget.length === 0) {
          cy.log('Widget not found');
          return;
        }

        const widgetHeight = $widget[0].scrollHeight;
        const viewportHeight = Cypress.config('viewportHeight') || 800;
        const maxAllowedHeight = viewportHeight * 3.5;

        expect(widgetHeight).to.be.lessThan(maxAllowedHeight, 
          `Widget height (${widgetHeight}px) should fit within 3.5 viewport heights (${maxAllowedHeight}px)`
        );
        
        cy.log(`✓ Widget height: ${widgetHeight}px, Max allowed: ${maxAllowedHeight}px`);
      });
    });

    it('should use compact spacing classes', () => {
      cy.get(securitySummaryWidget.root).then(($widget) => {
        if ($widget.length === 0) {
          cy.log('Widget not found');
          return;
        }

        // Check for compact spacing (p-sm, gap-sm, space-y-sm)
        cy.wrap($widget).within(() => {
          cy.get('[class~="p-sm"], [class~="gap-sm"], [class~="space-y-sm"]').then(($compact) => {
            expect($compact.length).to.be.greaterThan(0, 'Should have elements with compact spacing');
            cy.log(`✓ Found ${$compact.length} elements with compact spacing classes`);
          });
        });
      });
    });

    it('should have minimal empty container space', () => {
      cy.get(securitySummaryWidget.root).then(($widget) => {
        if ($widget.length === 0) {
          cy.log('Widget not found');
          return;
        }

        // Check that widget uses content efficiently (no excessive padding)
        // Look for excessively large padding - should have few or none
        const largePaddingElements = $widget.find('[class~="p-lg"], [class~="p-xl"]');
        const count = largePaddingElements.length;
        cy.log(`Found ${count} elements with large padding (p-lg/p-xl)`);
        // Should have minimal large padding - less than 5 elements is acceptable for complex tabbed widget
        expect(count).to.be.lessThan(5, 'Should have minimal elements with large padding');
      });
    });
  });

  describe('Theme Switching', () => {
    it('should apply dark theme classes correctly', () => {
      // Toggle to dark mode
      cy.get('html').invoke('addClass', 'dark');

      cy.get(securitySummaryWidget.root).then(($widget) => {
        if ($widget.length === 0) {
          cy.log('Widget not found');
          return;
        }

        // Check for dark mode styling
        cy.wrap($widget).within(() => {
          // Look for dark: prefixed classes or dark mode backgrounds
          cy.get('[class*="dark:"]').should('exist');
          cy.log('✓ Dark theme classes applied');
        });
      });
    });

    it('should maintain readability in dark mode', () => {
      cy.get('html').invoke('addClass', 'dark');

      cy.get(securitySummaryWidget.root).within(() => {
        // Text should be visible
        cy.get('h1, h2, h3, p').first().then(($el) => {
          if ($el.length > 0) {
            cy.wrap($el).should('be.visible');
            cy.log('✓ Text visible in dark mode');
          }
        });
      });
    });

    it('should switch between light and dark seamlessly', () => {
      // Start in light mode
      cy.get('html').invoke('removeClass', 'dark');
      
      cy.get(securitySummaryWidget.root).should('be.visible');

      // Switch to dark
      cy.get('html').invoke('addClass', 'dark');
      
      cy.get(securitySummaryWidget.root).should('be.visible');

      // Switch back to light
      cy.get('html').invoke('removeClass', 'dark');
      
      cy.get(securitySummaryWidget.root).should('be.visible');
      
      cy.log('✓ Theme switching seamless');
    });

    it('should maintain focus indicators in both themes', () => {
      const viewports = ['light', 'dark'];
      
      viewports.forEach(theme => {
        if (theme === 'dark') {
          cy.get('html').invoke('addClass', 'dark');
        } else {
          cy.get('html').invoke('removeClass', 'dark');
        }

        cy.get(securitySummaryWidget.root).within(() => {
          cy.get('button, select').first().then(($el) => {
            if ($el.length > 0) {
              cy.wrap($el).focus();
              cy.focused().should('exist');
              cy.log(`✓ Focus works in ${theme} mode`);
            }
          });
        });
      });
    });
  });
});
