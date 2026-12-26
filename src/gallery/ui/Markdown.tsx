import { Fragment, type ReactNode } from "react";
import { documents } from "../documents";
import { EMAIL, GITHUB } from "../links";

// As much Markdown as the project's documents use: headings, paragraphs, lists, bold, code and links.

/** A link written for GitHub, pointed at the page of the same document here. */
function address(href: string, portuguese: boolean): string {
  if (/^(https:|mailto:)/.test(href)) return href;
  const name = href.split("/").pop()?.replace(/\.md$/, "").toLowerCase();
  const doc = documents.find(({ slug }) => slug === name);
  if (!doc) return `${GITHUB}/blob/main/${href.replace(/^(\.\.\/)+/, "")}`;
  // a translation reaches for the English original by leaving its folder
  return `#/${doc.slug}${portuguese && doc.pt && !href.startsWith("../") ? "/pt-br" : ""}`;
}

const inlines = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|contact@ordreth\.com)/;

function inline(text: string, portuguese: boolean): ReactNode {
  return text.split(inlines).map((part, index) => {
    const key = `${index}:${part}`;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <a key={key} href={address(link[2] ?? "", portuguese)}>
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("**")) return <strong key={key}>{inline(part.slice(2, -2), portuguese)}</strong>;
    if (part.startsWith("`")) return <code key={key}>{part.slice(1, -1)}</code>;
    if (part === EMAIL) {
      return (
        <a key={key} href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

export function Markdown({ text, portuguese }: { text: string; portuguese: boolean }) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const heading = /^(#{1,3}) (.*)/.exec(block);
      if (heading) {
        const level = heading[1]?.length;
        const Tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3";
        return (
          <Tag key={block} tabIndex={level === 1 ? -1 : undefined}>
            {heading[2]}
          </Tag>
        );
      }
      if (block.startsWith("- ")) {
        return (
          <ul key={block}>
            {block
              .slice(2)
              .split("\n- ")
              .map((item) => (
                <li key={item}>{inline(item.replace(/\s*\n\s*/g, " "), portuguese)}</li>
              ))}
          </ul>
        );
      }
      return <p key={block}>{inline(block.replace(/\s*\n\s*/g, " "), portuguese)}</p>;
    });
}
