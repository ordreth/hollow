import { Combobox } from "../../../combobox";
import { CheckIcon } from "../../../combobox/icons";

const zones = Intl.supportedValuesOf("timeZone").map((zone) => zone.replaceAll("_", " "));

export default function TimeZone() {
  return (
    // only the first 50 matches are rendered: type more to reach the rest
    <Combobox.Root items={zones} limit={50} autoHighlight>
      <Combobox.Input aria-label="Time zone" placeholder="Type a city" />
      <Combobox.Content>
        <Combobox.Empty>No zone by that name.</Combobox.Empty>
        <Combobox.List>
          {(zone: string) => (
            <Combobox.Item key={zone} value={zone} indicator={<CheckIcon />}>
              {zone}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}
