// The project's own documents, shown as they are in the repository. The legal ones have a Portuguese translation.
import changelog from "../../CHANGELOG.md?raw";
import privacyPt from "../../docs/pt-BR/PRIVACY.md?raw";
import securityPt from "../../docs/pt-BR/SECURITY.md?raw";
import supportPt from "../../docs/pt-BR/SUPPORT.md?raw";
import termsPt from "../../docs/pt-BR/TERMS.md?raw";
import license from "../../LICENSE?raw";
import privacy from "../../PRIVACY.md?raw";
import security from "../../SECURITY.md?raw";
import support from "../../SUPPORT.md?raw";
import terms from "../../TERMS.md?raw";

export type Doc = { slug: string; title: string; en: string; pt?: string };

export const documents: Doc[] = [
  { slug: "terms", title: "Terms of use", en: terms, pt: termsPt },
  { slug: "privacy", title: "Privacy", en: privacy, pt: privacyPt },
  { slug: "security", title: "Security", en: security, pt: securityPt },
  { slug: "support", title: "Support", en: support, pt: supportPt },
  { slug: "license", title: "License", en: `# MIT License\n\n${license.replace(/^MIT License\s+/, "")}` },
  { slug: "changelog", title: "Changelog", en: changelog },
];

/** "privacy" is the document, "privacy/pt-br" its translation. */
export function findDocument(route: string): { doc: Doc; portuguese: boolean } | undefined {
  const [slug, locale] = route.split("/");
  const doc = documents.find((entry) => entry.slug === slug);
  return doc && { doc, portuguese: locale === "pt-br" && Boolean(doc.pt) };
}
