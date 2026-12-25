import { Autocomplete } from "../../../autocomplete";

type Shelf = { value: string; items: string[] };

const shelves: Shelf[] = [
  { value: "Herbs", items: ["Basil", "Coriander", "Parsley"] },
  { value: "Spices", items: ["Cardamom", "Cumin", "Paprika"] },
];

export default function Ingredient() {
  return (
    <Autocomplete.Root items={shelves}>
      <Autocomplete.Input aria-label="Ingredient" placeholder="Anything you cook with" />
      <Autocomplete.Content>
        <Autocomplete.Empty>Not on the shelves. It goes in as typed.</Autocomplete.Empty>
        <Autocomplete.List>
          {(shelf: Shelf) => (
            <Autocomplete.Group key={shelf.value} items={shelf.items}>
              <Autocomplete.GroupLabel>{shelf.value}</Autocomplete.GroupLabel>
              <Autocomplete.Collection>
                {(item: string) => (
                  <Autocomplete.Item key={item} value={item}>
                    {item}
                  </Autocomplete.Item>
                )}
              </Autocomplete.Collection>
            </Autocomplete.Group>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
  );
}
