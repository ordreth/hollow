import { components, grouped } from "../components";
import { link, scrollToSection } from "../router";
import type { ShapeName } from "../scene/shapes";
import { Silhouette } from "../ui/Silhouette";
import { Wordmark } from "../ui/Wordmark";
import { words } from "../ui/words";

const bar = [
  "Works by keyboard, pointer and touch, with tests written for Chromium, Firefox, WebKit and a phone screen.",
  "Runs under a strict Content Security Policy, and calls nobody.",
  "Each core is about a kilobyte gzipped, on a budget a check enforces.",
  "Renders on a server, and gives way to your own CSS.",
];

export function Home({ onPeek }: { onPeek: (shape: ShapeName | null) => void }) {
  const Anatomy = components[0]?.doc?.Anatomy;
  return (
    <>
      <section className="hero">
        <Wordmark text="Hollow" empty="UI" />
        <p className="hero-line">React components that arrive empty.</p>
        <p className="hero-sub">
          Behaviour and accessibility are inside. Looks, motion and icons go on only where you want them.
        </p>
        <div className="actions">
          <button type="button" className="button button-solid" onClick={() => scrollToSection("collection")}>
            Browse components
          </button>
          <button type="button" className="button" onClick={() => scrollToSection("use")}>
            Copy the code
          </button>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="use">
        <h2 id="use">Copy it into your project</h2>
        <p className="intro">
          There is no npm package yet, and you do not need one: each component page has its files, ready to take.
        </p>
        <ol className="how">
          <li>
            <h3>Pick a component</h3>
            <p>Open it and go to Source. Choose the layers you want: the core, its styles, icons, motion.</p>
          </li>
          <li>
            <h3>Copy its files</h3>
            <p>Put them in src/hollow/ and keep the folders, so that they keep finding each other.</p>
          </li>
          <li>
            <h3>Install and import</h3>
            <p>Run the command the page shows, then import the parts. React 19 or newer.</p>
          </li>
        </ol>
        <a className="button button-solid" {...link("select")}>
          Start with Select
        </a>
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
