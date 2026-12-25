import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import icon from "../../brand/nautilus.svg?url";
import { components, grouped } from "./components";
import { ComponentPage, Planned, sections } from "./pages/ComponentPage";
import { Home } from "./pages/Home";
import { link, navigate, scrollToSection, useRoute } from "./router";
import type { ShapeName } from "./scene/shapes";
import { Tunnel } from "./scene/Tunnel";
import { toggleScheme, useScheme } from "./theme";
import { Nav } from "./ui/Nav";
import { type Entries, Palette } from "./ui/Palette";

export function App() {
  const route = useRoute();
  const component = components.find(({ slug }) => slug === route);
  const scheme = useScheme();
  const [searching, setSearching] = useState(false);
  const [xray, setXray] = useState(false);
  const [peek, setPeek] = useState<ShapeName | null>(null);
  const { scrollY } = useScroll();
  // the scene steps back once there is something to read over it
  const presence = useTransform(scrollY, [0, 700], [1, 0.16]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-xray", xray);
  }, [xray]);

  useEffect(() => {
    document.title = component ? `${component.name}, Hollow UI` : "Hollow UI";
  }, [component]);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        setSearching(true);
      }
      // not where a letter means something: a text field, or a select and its list
      const typing = (event.target as Element).closest("input, textarea, [role=combobox], [role=listbox], [role=menu]");
      if (event.key === "X" && !typing) setXray((on) => !on);
    };
    addEventListener("keydown", shortcut);
    return () => removeEventListener("keydown", shortcut);
  }, []);

  const entries: Entries[] = [
    ...grouped.map(([group, members]) => ({
      value: group,
      items: members.map(({ slug, name, line, doc }) => ({
        label: name,
        hint: doc ? line : "Planned",
        run: () => navigate(slug),
      })),
    })),
    {
      value: "Sections",
      items: components.flatMap(({ slug, name, doc }) =>
        doc
          ? sections.map(([id, section]) => ({
              label: `${name}: ${section}`,
              hint: "Section",
              run: () => {
                if (location.hash !== `#/${slug}`) navigate(slug);
                setTimeout(() => scrollToSection(id), 50);
              },
            }))
          : [],
      ),
    },
    {
      value: "Gallery",
      items: [
        { label: "Home", hint: "The collection", run: () => navigate("") },
        { label: "Light or dark", hint: "Action", run: () => toggleScheme() },
        { label: "X-ray", hint: "Shift X", run: () => setXray((on) => !on) },
      ],
    },
  ];

  return (
    <>
      {/* behind the home page it fills the screen; behind a component it stays with the title */}
      <motion.div
        className={component?.doc ? "world world-title" : "world"}
        style={{ opacity: component?.doc ? 0.35 : presence }}
      >
        <Tunnel shape={peek ?? component?.shape ?? "home"} />
      </motion.div>

      <header className="top">
        <a className="brand" {...link("")}>
          <img src={icon} alt="" width="28" height="28" />
          Hollow UI
        </a>
        <Nav route={route} />
        <div className="tools">
          <button type="button" onClick={() => setSearching(true)}>
            Search
          </button>
          <button type="button" aria-pressed={xray} onClick={() => setXray(!xray)}>
            X-ray
          </button>
          <button type="button" onClick={(event) => toggleScheme(event.clientX, event.clientY)}>
            {scheme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <main key={route} onPointerLeave={() => setPeek(null)}>
        {component?.doc ? (
          <ComponentPage component={component} doc={component.doc} />
        ) : component ? (
          <Planned component={component} />
        ) : (
          <Home onPeek={setPeek} onSearch={() => setSearching(true)} />
        )}
      </main>

      <footer>
        <p aria-hidden="true">Hollow</p>
        <small>MIT licence. Behaviour by Base UI. Not published yet.</small>
      </footer>

      <Palette open={searching} onOpenChange={setSearching} entries={entries} />
    </>
  );
}
