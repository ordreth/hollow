import { useRef, useState } from "react";
import { Autocomplete } from "../../../autocomplete";

const all = ["astro", "biome", "esbuild", "motion", "react", "rolldown", "typescript", "vite", "vitest"];
// stands for a server that takes a while
const search = (query: string) =>
  new Promise<string[]>((answer) =>
    setTimeout(() => answer(all.filter((name) => name.includes(query.toLowerCase()))), 400),
  );

export default function Dependency() {
  const [found, setFound] = useState<string[]>([]);
  const [waiting, setWaiting] = useState(false);
  const latest = useRef(0);

  const ask = async (query: string) => {
    const mine = ++latest.current;
    setWaiting(query !== "");
    const answer = query ? await search(query) : [];
    // an older answer must not land on a newer question
    if (mine !== latest.current) return;
    setFound(answer);
    setWaiting(false);
  };

  return (
    <Autocomplete.Root
      items={found}
      // the server has already filtered
      filter={null}
      onValueChange={(next, { reason }) => {
        if (reason !== "item-press") ask(next);
      }}
    >
      <Autocomplete.Input aria-label="Dependency" placeholder="Name a package" />
      <Autocomplete.Content>
        <Autocomplete.Status>{waiting && "Searching…"}</Autocomplete.Status>
        <Autocomplete.List>
          {(name: string) => (
            <Autocomplete.Item key={name} value={name}>
              {name}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
  );
}
