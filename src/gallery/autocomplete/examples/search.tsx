import { Clock3 } from "lucide-react";
import { useState } from "react";
import { Autocomplete } from "../../../autocomplete";

const recent = ["focus order", "keyboard shortcuts", "reduced motion", "screen reader"];

export default function Search() {
  const [sent, setSent] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(`Searched for: ${new FormData(event.currentTarget).get("q")}`);
      }}
    >
      <Autocomplete.Root items={recent} name="q" openOnInputClick submitOnItemClick>
        <Autocomplete.Input aria-label="Search the guides" placeholder="Search, then press Enter" />
        <Autocomplete.Content>
          <Autocomplete.List>
            {(query: string) => (
              <Autocomplete.Item key={query} value={query} leading={<Clock3 size="1em" />}>
                {query}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
      {/* without one, Enter does not send this form: Base UI adds a second, hidden input */}
      <button type="submit">Search</button>
      <output>{sent}</output>
    </form>
  );
}
