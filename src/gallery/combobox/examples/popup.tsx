import { Combobox } from "../../../combobox";
import { CheckIcon, ChevronIcon } from "../../../combobox/icons";

const countries = ["Angola", "Brazil", "Cape Verde", "Japan", "Mozambique", "Norway", "Portugal", "Timor-Leste"];

export default function Country() {
  return (
    <Combobox.Root items={countries} defaultValue="Brazil" autoHighlight>
      <Combobox.Label>Country</Combobox.Label>
      <Combobox.Trigger icon={<ChevronIcon />}>
        <Combobox.Value />
      </Combobox.Trigger>
      <Combobox.Content aria-label="Choose a country">
        <Combobox.Input aria-label="Search countries" placeholder="Search" />
        <Combobox.Empty>No such country here.</Combobox.Empty>
        <Combobox.List>
          {(country: string) => (
            <Combobox.Item key={country} value={country} indicator={<CheckIcon />}>
              {country}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}
