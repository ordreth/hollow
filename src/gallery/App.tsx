import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import icon from "../../brand/nautilus.svg?url";
import { components, grouped } from "./components";
import { documents, findDocument } from "./documents";
import { ORDRETH } from "./links";
import { ComponentPage, Planned, sections } from "./pages/ComponentPage";
import { DocPage } from "./pages/DocPage";
import { Home } from "./pages/Home";
import { link, navigate, scrollToSection, useRoute } from "./router";
import type { ShapeName } from "./scene/shapes";
import { Tunnel } from "./scene/Tunnel";
import { toggleScheme } from "./theme";
import { Footer } from "./ui/Footer";
import { Nav } from "./ui/Nav";
import { type Entries, Palette } from "./ui/Palette";
import { Tools } from "./ui/Tools";

export function App() {
  const route = useRoute();
  const component = components.find(({ slug }) => slug === route);
  const page = component ? undefined : findDocument(route);
  const reading = Boolean(component?.doc || page);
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
    const title = component?.name ?? page?.doc.title;
    document.title = title ? `${title}, Hollow UI` : "Hollow UI";
  }, [component, page?.doc]);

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
      value: "Documents",
      items: documents.map(({ slug, title }) => ({ label: title, hint: "Document", run: () => navigate(slug) })),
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
      <motion.div className={reading ? "world world-title" : "world"} style={{ opacity: reading ? 0.35 : presence }}>
        <Tunnel shape={peek ?? component?.shape ?? "home"} />
      </motion.div>

      <header className="top">
        <div className="brand">
          <a {...link("")}>
            <img src={icon} alt="" width="28" height="28" />
            Hollow UI
          </a>
          <a className="by" href={ORDRETH}>
            by Ordreth
          </a>
        </div>
        <Nav route={route} />
        <Tools xray={xray} onXray={() => setXray(!xray)} onSearch={() => setSearching(true)} />
      </header>

      <main key={route} onPointerLeave={() => setPeek(null)}>
        {component?.doc ? (
          <ComponentPage component={component} doc={component.doc} />
        ) : component ? (
          <Planned component={component} />
        ) : page ? (
          <DocPage {...page} />
        ) : (
          <Home onPeek={setPeek} />
        )}
      </main>

      <Footer />

      <Palette open={searching} onOpenChange={setSearching} entries={entries} />
    </>
  );
}
