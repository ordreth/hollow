import { components, grouped } from "../components";
import { link, scrollToSection } from "../router";
import type { ShapeName } from "../scene/shapes";
import { Nautilus } from "../ui/Nautilus";
import { Silhouette } from "../ui/Silhouette";
import { Wordmark } from "../ui/Wordmark";
import { words } from "../ui/words";

const bar = [
  "Keyboard, pointer and touch, tried in Chromium, Firefox, WebKit and on a phone.",
  "Runs under a strict Content Security Policy, and calls nobody.",
  "Each core is about a kilobyte gzipped, on a budget a check enforces.",
  "Renders on a server, and gives way to your own CSS.",
];

export function Home({ onPeek, onSearch }: { onPeek: (shape: ShapeName | null) => void; onSearch: () => void }) {
  const Anatomy = components[0]?.doc?.Anatomy;
  return (
    <>
      <section className="hero">
        <Nautilus />
        <Wordmark text="Hollow" />
        <p className="hero-line">React components that arrive empty.</p>
        <p className="hero-sub">
          Behaviour and accessibility are inside. Looks, motion and icons go on only where you want them.
        </p>
        <div className="actions">
          <button type="button" className="button button-solid" onClick={() => scrollToSection("collection")}>
            Browse components
          </button>
          <button type="button" className="button" onClick={onSearch}>
            Search <kbd>Ctrl K</kbd>
          </button>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="collection">
        <h2 id="collection">The collection</h2>
        <p className="intro">{components.length} of them. Open one to see it work and take its code.</p>
        {grouped.map(([group, members]) => (
          <section key={group} className="group" aria-labelledby={`group-${group}`}>
            <h3 id={`group-${group}`}>{group}</h3>
            <div className="vitrine">
              {members.map(({ slug, name, line, shape, doc }) => (
                <article
                  key={slug}
                  className={doc ? "tile tile-built" : "tile"}
                  onPointerEnter={() => onPeek(shape)}
                  onPointerLeave={() => onPeek(null)}
                >
                  <Silhouette shape={shape} name={slug} />
                  <h4>
                    <a {...link(slug)}>{words(name)}</a>
                  </h4>
                  <p>{line}</p>
                  {!doc && <span className="status">Planned</span>}
                </article>
              ))}
            </div>
          </section>
        ))}
      </section>

      {Anatomy && (
        <section className="wrap section" aria-labelledby="layers">
          <h2 id="layers">Every component comes apart</h2>
          <p className="intro">This is one Select, taken to pieces. Drag it around, or put it back together.</p>
          <Anatomy />
        </section>
      )}

      <section className="wrap section" aria-labelledby="bar">
        <h2 id="bar">Held to one bar</h2>
        <ul className="bar">
          {bar.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
