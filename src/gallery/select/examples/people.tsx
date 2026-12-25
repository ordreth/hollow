import { Select } from "../../../select";
import { CheckIcon, ChevronIcon } from "../../../select/icons";

type Person = { id: number; name: string; initials: string; away?: boolean };

const people: Person[] = [
  { id: 1, name: "Ana Lima", initials: "AL" },
  { id: 2, name: "Bruno Sá", initials: "BS" },
  { id: 3, name: "Chidi Okafor", initials: "CO", away: true },
];

const badge = { display: "inline-grid", placeItems: "center", width: "1.75em", height: "1.75em" };

export default function People() {
  return (
    <Select.Root<Person>
      itemToStringLabel={(person) => person.name}
      itemToStringValue={(person) => String(person.id)}
      isItemEqualToValue={(item, value) => item.id === value.id}
    >
      <Select.Label>Assignee</Select.Label>
      <Select.Trigger icon={<ChevronIcon />}>
        <Select.Value placeholder="Nobody yet" />
      </Select.Trigger>
      <Select.Content>
        {people.map((person) => (
          <Select.Item
            key={person.id}
            value={person}
            disabled={person.away ?? false}
            leading={<span style={{ ...badge, border: "1px solid", borderRadius: "50%" }}>{person.initials}</span>}
            indicator={<CheckIcon />}
          >
            {person.name}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}
