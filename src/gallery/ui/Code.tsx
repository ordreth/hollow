import { Suspense, use, useState } from "react";
import { createCssVariablesTheme, createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

// colours come from --shiki-* in gallery.css, so one theme serves light and dark
const highlighter = createHighlighterCore({
  themes: [createCssVariablesTheme({ name: "gallery", variablePrefix: "--shiki-" })],
  langs: [import("shiki/langs/tsx.mjs"), import("shiki/langs/css.mjs"), import("shiki/langs/shellscript.mjs")],
  engine: createJavaScriptRegexEngine(),
});

type Props = { label: string; lang?: "tsx" | "css" | "shellscript"; children: string };

function Highlighted({ lang = "tsx", children }: Omit<Props, "label">) {
  const { tokens } = use(highlighter).codeToTokens(children, { lang, theme: "gallery" });
  return tokens.map((line, row) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the lines of one string never move
    <span key={row}>
      {line.map((token) => (
        <span key={token.offset} style={{ color: token.color }}>
          {token.content}
        </span>
      ))}
      {"\n"}
    </span>
  ));
}

export function Code({ label, lang, children }: Props) {
  const [copied, setCopied] = useState("Copy");
  const copy = () =>
    navigator.clipboard.writeText(children).then(
      () => setCopied("Copied"),
      () => setCopied("Copy failed"),
    );
  return (
    <section className="code" aria-label={label}>
      <button type="button" onClick={copy} onBlur={() => setCopied("Copy")}>
        {copied}
      </button>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a box that scrolls has to be reachable by keyboard */}
      <pre tabIndex={0}>
        <code>
          <Suspense fallback={children}>
            <Highlighted {...(lang && { lang })}>{children}</Highlighted>
          </Suspense>
        </code>
      </pre>
    </section>
  );
}
