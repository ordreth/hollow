import { Combobox } from "../../../combobox";
import { CheckIcon } from "../../../combobox/icons";

type Aisle = { value: string; items: string[] };

const aisles: Aisle[] = [
  { value: "Fruits", items: ["Apple", "Banana", "Cherry"] },
  { value: "Vegetables", items: ["Carrot", "Leek", "Parsnip"] },
];

export default function Grouped() {
  return (
    <Combobox.Root items={aisles}>
      <Combobox.Input aria-label="Grocery" placeholder="Find a grocery" />
      <Combobox.Content>
        <Combobox.Empty>Not on any shelf.</Combobox.Empty>
        <Combobox.List>
          {(aisle: Aisle) => (
            <Combobox.Group key={aisle.value} items={aisle.items}>
              <Combobox.GroupLabel>{aisle.value}</Combobox.GroupLabel>
              <Combobox.Collection>
                {(item: string) => (
                  <Combobox.Item key={item} value={item} indicator={<CheckIcon />}>
                    {item}
                  </Combobox.Item>
                )}
              </Combobox.Collection>
            </Combobox.Group>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}
