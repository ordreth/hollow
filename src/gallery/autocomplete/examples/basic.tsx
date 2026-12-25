import { useId } from "react";
import { Autocomplete } from "../../../autocomplete";
import { ChevronIcon, CloseIcon } from "../../../autocomplete/icons";

const tags = ["accessibility", "bug", "design", "documentation", "performance", "question"];

export default function Tag() {
  const id = useId();
  return (
    <Autocomplete.Root items={tags} openOnInputClick>
      <div>
        <label htmlFor={id}>Tag</label>
        <br />
        <Autocomplete.InputGroup>
          <Autocomplete.Input id={id} placeholder="An old one or a new one" />
          <Autocomplete.Clear aria-label="Clear the tag" icon={<CloseIcon />} />
          <Autocomplete.Trigger aria-label="Show the tags" icon={<ChevronIcon />} />
        </Autocomplete.InputGroup>
      </div>
      <Autocomplete.Content>
        <Autocomplete.List>
          {(tag: string) => (
            <Autocomplete.Item key={tag} value={tag}>
              {tag}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
  );
}
