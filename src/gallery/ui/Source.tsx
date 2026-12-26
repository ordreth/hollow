import { Check } from "lucide-react";
import { useState } from "react";
import { filesFor, installCommand, layersOf, sourceOf } from "../source";
import { Code } from "./Code";

const langOf = (path: string) => (path.endsWith(".css") ? "css" : path === "LICENSE" ? "text" : "tsx");

/** A component's files, to be copied into a project: pick the layers, install, take the files. */
export function Source({ slug }: { slug: string }) {
  const layers = layersOf(slug);
  // as the library has it: nothing that was not asked for
  const [wanted, setWanted] = useState(["Core", "Styles"]);
  const { paths, packages } = filesFor(layers.filter(({ name }) => wanted.includes(name)));
  const [shown, setShown] = useState("");
  const path = paths.includes(shown) ? shown : (paths[0] ?? "");
  const [taken, setTaken] = useState<string[]>([]);

  return (
    <div className="source">
      <fieldset className="source-layers">
        <legend>Layers to take</legend>
        {layers.map(({ name }) => (
          <label key={name}>
            <input
              type="checkbox"
              checked={wanted.includes(name)}
              disabled={name === "Core"}
              onChange={(event) =>
                setWanted(event.target.checked ? [...wanted, name] : wanted.filter((other) => other !== name))
              }
            />
            {name}
          </label>
        ))}
      </fieldset>

      <ol className="steps">
        <li>
          <h3>Install what they import</h3>
          <Code label="Install" lang="shellscript">
            {installCommand(packages)}
          </Code>
        </li>
        <li>
          <h3>Copy the files into src/hollow/, keeping the folders</h3>
          <div className="source-browser">
            <ul aria-label="Files to copy">
              {paths.map((file) => (
                <li key={file}>
                  <button type="button" aria-current={file === path || undefined} onClick={() => setShown(file)}>
                    <span>hollow/{file}</span>
                    {taken.includes(file) && <Check size="1em" role="img" aria-label="copied" />}
                  </button>
                </li>
              ))}
            </ul>
            <Code
              key={path}
              label={`Source: ${path}`}
              lang={langOf(path)}
              onCopy={() => setTaken((all) => (all.includes(path) ? all : [...all, path]))}
            >
              {sourceOf(path)}
            </Code>
          </div>
        </li>
        <li>
          <h3>Import it</h3>
          <p>
            As the block at the top of this page shows. Keep LICENSE with the files. A copy does not update itself: take
            the files again to get a fix.
          </p>
        </li>
      </ol>
    </div>
  );
}
