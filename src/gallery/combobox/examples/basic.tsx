import { useId } from "react";
import { Combobox } from "../../../combobox";
import { CheckIcon, ChevronIcon, CloseIcon } from "../../../combobox/icons";

const fruits = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Mango", "Peach", "Pear"];

export default function Basic() {
  const id = useId();
  return (
    <Combobox.Root items={fruits} autoHighlight>
      <div>
        <label htmlFor={id}>Fruit</label>
        <br />
        <Combobox.InputGroup>
          <Combobox.Input id={id} placeholder="Type a fruit" />
          <Combobox.Clear aria-label="Clear" icon={<CloseIcon />} />
          <Combobox.Trigger aria-label="Show the fruits" icon={<ChevronIcon />} />
        </Combobox.InputGroup>
      </div>
      <Combobox.Content>
        <Combobox.Empty>No fruit by that name.</Combobox.Empty>
        <Combobox.List>
          {(fruit: string) => (
            <Combobox.Item key={fruit} value={fruit} indicator={<CheckIcon />}>
              {fruit}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}
