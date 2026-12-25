import { Combobox as Base } from "@base-ui/react/combobox";
import { Combobox } from "../../../combobox";
import { CheckIcon } from "../../../combobox/icons";

type Person = { id: number; name: string; team: string; away?: boolean };

const people: Person[] = [
  { id: 1, name: "Ana Lima", team: "Design" },
  { id: 2, name: "Bruno Sá", team: "Platform" },
  { id: 3, name: "Chidi Okafor", team: "Platform", away: true },
  { id: 4, name: "Dana Ito", team: "Design" },
];

const badge = { display: "inline-grid", placeItems: "center", width: "1.75em", height: "1.75em" };
const initials = (name: string) => name.replace(/(\p{L})\p{L}*\s*/gu, "$1");
export default function People() {
  // ignores case and accents, as the default filter does
  const { contains } = Base.useFilter();
  return (
    <Combobox.Root<Person>
      items={people}
      itemToStringLabel={(person) => person.name}
      itemToStringValue={(person) => String(person.id)}
      // a person is found by name or by team
      filter={(person, query) => contains(person.name, query) || contains(person.team, query)}
    >
      <Combobox.Input aria-label="Assignee" placeholder="Name or team" />
      <Combobox.Content>
        <Combobox.Empty>Nobody like that.</Combobox.Empty>
        <Combobox.List>
          {(person: Person) => (
            <Combobox.Item
              key={person.id}
              value={person}
              disabled={person.away ?? false}
              leading={
                <span style={{ ...badge, border: "1px solid", borderRadius: "50%" }}>{initials(person.name)}</span>
              }
              indicator={<CheckIcon />}
            >
              <span>
                {person.name}
                <br />
                <small>{person.team}</small>
              </span>
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}
