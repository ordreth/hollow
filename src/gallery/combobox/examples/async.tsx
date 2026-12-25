import { useRef, useState } from "react";
import { Combobox } from "../../../combobox";
import { CheckIcon } from "../../../combobox/icons";

const all = ["astro", "biome", "esbuild", "motion", "react", "rolldown", "typescript", "vite", "vitest"];
// stands for a server that takes a while
const search = (query: string) =>
  new Promise<string[]>((answer) =>
    setTimeout(() => answer(all.filter((name) => name.includes(query.toLowerCase()))), 400),
  );

export default function Packages() {
  const [found, setFound] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [waiting, setWaiting] = useState(false);
  const latest = useRef(0);

  const ask = async (next: string) => {
    const mine = ++latest.current;
    setQuery(next);
    setWaiting(next !== "");
    const answer = next ? await search(next) : [];
    // an older answer must not land on a newer question
    if (mine !== latest.current) return;
    setFound(answer);
    setWaiting(false);
  };

  return (
    <Combobox.Root
      items={found}
      // the server has already filtered
      filter={null}
      onInputValueChange={(next, { reason }) => {
        if (reason !== "item-press") ask(next);
      }}
    >
      <Combobox.Input aria-label="Package" placeholder="Search packages" />
      <Combobox.Content>
        <Combobox.Status>{waiting && "Searching…"}</Combobox.Status>
        <Combobox.Empty>{!waiting && (query ? "Nothing by that name." : "Type to search.")}</Combobox.Empty>
        <Combobox.List>
          {(name: string) => (
            <Combobox.Item key={name} value={name} indicator={<CheckIcon />}>
              {name}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}
