import { type Doc, documents } from "../documents";
import { link } from "../router";
import { Markdown } from "../ui/Markdown";

export function DocPage({ doc, portuguese }: { doc: Doc; portuguese: boolean }) {
  return (
    <div className="docs">
      <nav className="sidebar" aria-label="Documents">
        <ul>
          {documents.map(({ slug, title }) => (
            <li key={slug}>
              <a {...link(slug)} aria-current={doc.slug === slug ? "page" : undefined}>
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="docs-page">
        <div className="wrap prose">
          {doc.pt && (
            <nav className="locales" aria-label="Language">
              <a {...link(doc.slug)} lang="en" aria-current={portuguese ? undefined : "true"}>
                English
              </a>
              <a {...link(`${doc.slug}/pt-br`)} lang="pt-BR" aria-current={portuguese ? "true" : undefined}>
                Português
              </a>
            </nav>
          )}
          <article lang={portuguese ? "pt-BR" : "en"}>
            <Markdown text={(portuguese && doc.pt) || doc.en} portuguese={portuguese} />
          </article>
        </div>
      </div>
    </div>
  );
}
