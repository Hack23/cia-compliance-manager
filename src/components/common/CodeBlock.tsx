import React, { useState, useMemo, useRef, useEffect } from "react";
import { CodeBlockProps } from "../../types/componentPropExports";

/**
 * Token-based syntax highlighting.
 *
 * Produces plain token objects that React renders as text nodes and
 * spans - no HTML strings and no dangerouslySetInnerHTML, so code
 * content can never inject markup. Tokenizing per line also means
 * multi-line constructs cannot produce unbalanced tags.
 */
type TokenKind = "comment" | "string" | "keyword" | "number";

interface CodeToken {
  text: string;
  className?: string;
}

const TOKEN_CLASSES: Record<TokenKind, string> = {
  comment: "text-gray-500 dark:text-gray-400 italic",
  string: "text-green-600 dark:text-green-400",
  keyword: "text-purple-600 dark:text-purple-400",
  number: "text-blue-600 dark:text-blue-400",
};

interface LanguagePattern {
  pattern: RegExp;
  groups: TokenKind[];
}

const TYPESCRIPT_PATTERN: LanguagePattern = {
  pattern:
    /(\/\/.*$|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b(?:const|let|var|function|return|if|else|for|while|class|interface|type|import|export|from|default|async|await|try|catch|throw|new|this|extends|implements|public|private|protected|static|readonly)\b)|(\b\d+\b)/gm,
  groups: ["comment", "string", "keyword", "number"],
};

const PYTHON_PATTERN: LanguagePattern = {
  pattern:
    /(#.*$)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b(?:def|class|if|elif|else|for|while|return|import|from|as|try|except|finally|with|lambda|yield|raise|pass|break|continue|True|False|None)\b)/gm,
  groups: ["comment", "string", "keyword"],
};

const BASH_PATTERN: LanguagePattern = {
  pattern:
    /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b(?:if|then|else|elif|fi|for|do|done|while|case|esac|function|return|exit|cd|ls|mkdir|rm|cp|mv|echo|cat|grep|sed|awk)\b)/gm,
  groups: ["comment", "string", "keyword"],
};

function getLanguagePattern(language?: string): LanguagePattern | undefined {
  if (language === "typescript" || language === "javascript" || language === "jsx" || language === "tsx") {
    return TYPESCRIPT_PATTERN;
  }
  if (language === "python") {
    return PYTHON_PATTERN;
  }
  if (language === "bash" || language === "shell") {
    return BASH_PATTERN;
  }
  return undefined;
}

/**
 * Tokenize a single line of code for the given language.
 */
function tokenizeLine(line: string, language?: string): CodeToken[] {
  const config = getLanguagePattern(language);
  if (!config || line === "") {
    return line === "" ? [] : [{ text: line }];
  }

  const tokens: CodeToken[] = [];
  let lastIndex = 0;
  config.pattern.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = config.pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index) });
    }
    const groupIndex = match.slice(1).findIndex((group) => group !== undefined);
    const kind = groupIndex >= 0 ? config.groups[groupIndex] : undefined;
    tokens.push({ text: match[0], className: kind ? TOKEN_CLASSES[kind] : undefined });
    lastIndex = match.index + match[0].length;
    if (match[0].length === 0) {
      config.pattern.lastIndex += 1;
    }
  }
  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex) });
  }
  return tokens;
}

function renderTokens(tokens: CodeToken[], lineIndex: number): React.ReactNode[] {
  return tokens.map((token, tokenIndex) =>
    token.className ? (
      <span key={`${lineIndex}-${tokenIndex}`} className={token.className}>
        {token.text}
      </span>
    ) : (
      token.text
    )
  );
}

/**
 * CodeBlock component - displays code with optional syntax highlighting and copy functionality
 * 
 * ## Business Perspective
 * 
 * Provides clear, readable code examples to technical teams implementing
 * security controls, improving comprehension and reducing implementation errors.
 * Critical for effective knowledge transfer and documentation. 📝
 * 
 * ## Technical Perspective
 * 
 * This component provides theme-aware code display without external dependencies.
 * It uses simple regex-based syntax highlighting for common languages (TypeScript,
 * JavaScript, Python, Bash). Supports copy-to-clipboard functionality and optional
 * line numbers.
 * 
 * **Security Note**: The 'code' prop is rendered as React text nodes (never as
 * HTML), so arbitrary code content is safe to display: markup in the input is
 * shown literally instead of being interpreted.
 * 
 * @component
 * 
 * @example
 * ```tsx
 * <CodeBlock
 *   language="typescript"
 *   code={`const hello = "world";\nconsole.log(hello);`}
 *   showLineNumbers={true}
 *   copyable={true}
 * />
 * ```
 */
const CodeBlock: React.FC<CodeBlockProps> = ({
  language,
  code,
  showLineNumbers = false,
  copyable = true,
  className = "",
  testId = "code-block",
}) => {
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== undefined) {
        clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (copiedTimerRef.current !== undefined) {
        clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  const tokenizedLines = useMemo(
    () => code.split("\n").map((line) => tokenizeLine(line, language)),
    [code, language]
  );

  return (
    <div
      className={`relative rounded-md overflow-hidden ${className}`}
      data-testid={testId}
    >
      {/* Header with language and copy button */}
      <div className="flex items-center justify-between px-lg py-md bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
          {language || "code"}
        </span>
        {copyable && (
          <button
            onClick={handleCopy}
            className="text-xs px-md py-xs rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            data-testid={`${testId}-copy-button`}
            aria-label="Copy code to clipboard"
          >
            <span aria-live="polite" aria-atomic="true">
              {copied ? "Copied!" : "Copy"}
            </span>
          </button>
        )}
      </div>

      {/* Code content */}
      <div className="bg-gray-50 dark:bg-gray-900 overflow-x-auto">
        <pre className="p-lg text-sm">
          <code className="font-mono">
            {showLineNumbers ? (
              <table className="w-full border-collapse">
                <tbody>
                  {tokenizedLines.map((lineTokens, index) => (
                    <tr key={index}>
                      <td className="pr-lg text-right text-gray-400 dark:text-gray-600 select-none align-top">
                        {index + 1}
                      </td>
                      <td className="text-gray-800 dark:text-gray-200">
                        {lineTokens.length === 0
                          ? "\u00a0"
                          : renderTokens(lineTokens, index)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-gray-800 dark:text-gray-200">
                {tokenizedLines.map((lineTokens, index) => (
                  <div key={index}>
                    {lineTokens.length === 0
                      ? "\u00a0"
                      : renderTokens(lineTokens, index)}
                  </div>
                ))}
              </div>
            )}
          </code>
        </pre>
      </div>
    </div>
  );
};

export default CodeBlock;
