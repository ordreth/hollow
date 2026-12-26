import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { type components, grouped } from "../components";
import type { ComponentDoc } from "../doc";
import { link, scrollToSection } from "../router";
import { Code } from "../ui/Code";
import { Keyboard } from "../ui/Keyboard";
import { Sidebar } from "../ui/Sidebar";
import { Silhouette } from "../ui/Silhouette";
import { Source } from "../ui/Source";
import { Tokens } from "../ui/Tokens";
import { words } from "../ui/words";

export const sections = [
  ["source", "Source"],
  ["anatomy", "Anatomy"],
  ["playground", "Playground"],
  ["examples", "Examples"],
  ["keyboard", "Keyboard"],
  ["api", "API"],
  ["styling", "Styling"],
] as const;

type Component = (typeof components)[number];

function Sections() {
  const [current, setCurrent] = useState("source");
  useEffect(() => {
    // the section that crosses the upper third is the current one
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const [id] of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sections" aria-label="On this page">
      {sections.map(([id, name]) => (
        <button key={id} type="button" aria-current={current === id || undefined} onClick={() => scrollToSection(id)}>
          {current === id && <motion.span layoutId="current" className="current" />}
          <span>{name}</span>
        </button>
      ))}
    </nav>
  );
}

function Example({ title, text, Demo, source, wide }: ComponentDoc["examples"][number]) {
  const [shown, setShown] = useState(false);
  const still = useReducedMotion();
  return (
    <div className={wide ? "example example-wide" : "example"}>
      <article>
        <h3>{title}</h3>
        <p>{text}</p>
        <div className={wide ? "demo demo-row" : "demo"}>
          <Demo />
        </div>
        <button type="button" className="show-code" aria-expanded={shown} onClick={() => setShown(!shown)}>
          {shown ? "Hide the code" : "Show the code"}
        </button>
        <AnimatePresence initial={false}>
          {shown && (
            <motion.div
              className="drawer"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={still ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0 }}
            >
              <Code label={`Code: ${title}`}>{source}</Code>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </div>
  );
}

// the order of the sidebar, one group after another
const ordered = grouped.flatMap(([, members]) => members);

function Pager({ slug }: { slug: string }) {
  const at = ordered.findIndex((entry) => entry.slug === slug);
  const [previous, next] = [ordered[at - 1], ordered[at + 1]];
  return (
    <nav className="pager wrap" aria-label="Previous and next">
      {previous && (
        <a {...link(previous.slug)}>
          <small>Previous</small>
          {previous.name}
        </a>
      )}
      {next && (
        <a className="pager-next" {...link(next.slug)}>
          <small>Next</small>
          {next.name}
        </a>
      )}
    </nav>
  );
}

export function ComponentPage({ component, doc }: { component: Component; doc: ComponentDoc }) {
  const { slug, name, line, shape } = component;
  return (
    <div className="docs">
      <Sidebar current={slug} />
      <div className="docs-page">
        <header className="masthead wrap">
          <Silhouette shape={shape} name={slug} />
          <h1 tabIndex={-1}>{words(name)}</h1>
          <p>{line}</p>
          <Code label="Imports">{doc.importCode}</Code>
        </header>
        <Sections />

        <section className="wrap section" id="source" aria-labelledby="source-title">
          <h2 id="source-title">Source</h2>
          <p className="intro">
            Copy {name} into your project: these are the files the gallery runs. There is no npm package yet.
          </p>
          <Source key={slug} slug={slug} />
        </section>

        <section className="wrap section" id="anatomy" aria-labelledby="anatomy-title">
          <h2 id="anatomy-title">Anatomy</h2>
          <p className="intro">A core that behaves, and layers you choose. Pull them apart and use the specimen.</p>
          <doc.Anatomy />
        </section>

        <section className="wrap section" id="playground" aria-labelledby="playground-title">
          <h2 id="playground-title">Playground</h2>
          <p className="intro">
            {doc.playgroundText ?? "Move it, turn layers on and off, and take the code with you."}
          </p>
          <doc.Playground />
        </section>

        <section className="wrap section" id="examples" aria-labelledby="examples-title">
          <h2 id="examples-title">Examples</h2>
          <p className="intro">Each one is running the code it shows. Turn on X-ray to see their parts.</p>
          <div className="examples">
            {doc.examples.map((example) => (
              <Example key={example.id} {...example} />
            ))}
          </div>
        </section>

        <section className="wrap section" id="keyboard" aria-labelledby="keyboard-title">
          <h2 id="keyboard-title">Keyboard</h2>
          <Keyboard keys={doc.keys} Specimen={doc.Keyboard} />
        </section>

        <section className="wrap section" id="api" aria-labelledby="api-title">
          <h2 id="api-title">API</h2>
          <p className="intro">
            Every part also takes className, style, render and the other props of its Base UI part.
          </p>
          {doc.api.map(({ part, text, props }) => (
            <div key={part} className="part">
              <h3>{part}</h3>
              <p>{text}</p>
              {props.length > 0 && (
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Prop</th>
                      <th scope="col">Type</th>
                      <th scope="col">What it does</th>
                    </tr>
                  </thead>
                  <tbody>
                    {props.map(([prop, type, does]) => (
                      <tr key={prop}>
                        <td>
                          <code>{prop}</code>
                        </td>
                        <td>
                          <code>{type}</code>
                        </td>
                        <td>{does}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))}
        </section>

        <section className="wrap section" id="styling" aria-labelledby="styling-title">
          <h2 id="styling-title">Styling</h2>
          <p className="intro">
            Change these and every component on the site follows. In your app they go in a :root rule outside any layer.
          </p>
          <Tokens />
          <table className="attributes">
            <thead>
              <tr>
                <th scope="col">Attribute</th>
                <th scope="col">When it is there</th>
              </tr>
            </thead>
            <tbody>
              {doc.attributes.map(([attribute, when]) => (
                <tr key={attribute}>
                  <td>
                    <code>{attribute}</code>
                  </td>
                  <td>{when}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="intro">
            With Tailwind, import the stylesheet from your CSS after Tailwind. Under a strict Content Security Policy,
            wrap the app in Base UI's CSPProvider.
          </p>
          <Code
            label="Setup"
            lang="css"
          >{`@import "tailwindcss";\n@import "@ordreth/hollow/${slug}/${slug}.css";`}</Code>
        </section>
        <Pager slug={slug} />
      </div>
    </div>
  );
}

export function Planned({ component }: { component: Component }) {
  return (
    <section className="hero">
      <Silhouette shape={component.shape} name={component.slug} />
      <h1 className="planned-name">{component.name}</h1>
      <p className="hero-line">{component.line}</p>
      <p className="hero-sub">Not built yet. A component arrives only once it passes every check.</p>
      <div className="actions">
        <a className="button button-solid" {...link("select")}>
          Open Select
        </a>
        <a className="button" {...link("")}>
          The collection
        </a>
      </div>
    </section>
  );
}
