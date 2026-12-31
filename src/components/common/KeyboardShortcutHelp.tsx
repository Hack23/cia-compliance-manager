/**
 * KeyboardShortcutHelp modal component
 * 
 * @module components/common/KeyboardShortcutHelp
 */

import React, { useEffect, useMemo, useRef } from 'react';
import { KeyboardShortcutHelpProps, GroupedShortcuts } from '../../types/keyboard';
import { ShortcutBadge } from './ShortcutBadge';
import { SHORTCUT_CATEGORY_LABELS, KEYBOARD_TEST_IDS } from '../../constants/keyboardShortcuts';
import { useKeyboardShortcutContext } from '../../contexts/KeyboardShortcutContext';

/**
 * KeyboardShortcutHelp component displays a modal with all available keyboard shortcuts
 * 
 * @example
 * ```tsx
 * <KeyboardShortcutHelp isOpen={showHelp} onClose={() => setShowHelp(false)} />
 * ```
 */
export const KeyboardShortcutHelp: React.FC<KeyboardShortcutHelpProps> = ({
  isOpen,
  onClose,
  shortcuts: providedShortcuts,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const context = useKeyboardShortcutContext();
  const shortcuts = providedShortcuts || context.shortcuts;

  const groupedShortcuts = useMemo<GroupedShortcuts>(() => {
    const groups: GroupedShortcuts = {};
    
    Object.values(shortcuts).forEach((shortcut) => {
      const category = shortcut.category;
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(shortcut);
    });
    
    return groups;
  }, [shortcuts]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        onClose();
        e.preventDefault();
        e.stopPropagation();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    let cleanup: (() => void) | undefined;

    const rafId = requestAnimationFrame(() => {
      const modal = dialogRef.current;
      if (!modal) return;

      const focusableElements = modal.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      const handleTab = (e: KeyboardEvent): void => {
        if (e.key !== 'Tab') return;

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      };

      modal.addEventListener('keydown', handleTab);
      firstElement?.focus();

      cleanup = () => modal.removeEventListener('keydown', handleTab);
    });

    return () => {
      cancelAnimationFrame(rafId);
      cleanup?.();
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 cursor-default"
        data-testid={KEYBOARD_TEST_IDS.HELP_MODAL}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="keyboard-shortcuts-title"
        className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2
            id="keyboard-shortcuts-title"
            className="text-heading font-bold text-gray-900 dark:text-white"
            data-testid={KEYBOARD_TEST_IDS.HELP_MODAL_TITLE}
          >
            <span aria-hidden="true">⌨️</span> Keyboard Shortcuts
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-11 min-w-11 items-center justify-center text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Close keyboard shortcuts dialog"
            data-testid={KEYBOARD_TEST_IDS.HELP_MODAL_CLOSE}
          >
            <svg
              className="w-6 h-6"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6 flex-1">
          {Object.entries(groupedShortcuts).map(([category, categoryShortcuts]) => (
            <div
              key={category}
              className="mb-6 last:mb-0"
              data-testid={KEYBOARD_TEST_IDS.HELP_MODAL_CATEGORY}
            >
              <h3 className="text-subheading font-semibold text-gray-900 dark:text-white mb-3">
                {SHORTCUT_CATEGORY_LABELS[category as keyof typeof SHORTCUT_CATEGORY_LABELS] || category}
              </h3>
              <div className="space-y-2">
                {categoryShortcuts.map((shortcut) => (
                  <div
                    key={shortcut.id}
                    className="flex flex-wrap items-center justify-between gap-sm py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    data-testid={KEYBOARD_TEST_IDS.HELP_MODAL_SHORTCUT}
                  >
                    <span className="text-gray-700 dark:text-gray-300">
                      {shortcut.description}
                    </span>
                    <ShortcutBadge
                      shortcut={shortcut.keys}
                      size="md"
                      platformSpecific={true}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          <p className="text-body text-gray-700 dark:text-gray-300 text-center">
            Press <ShortcutBadge shortcut="Escape" size="sm" /> to close this dialog
          </p>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcutHelp;
