import { DropdownMenu } from "../../../dropdown-menu";
import { ChevronIcon } from "../../../dropdown-menu/icons";

const stores = ["Rope", "Tar", "Sailcloth", "Lamp oil", "Biscuit", "Water", "Charts", "Flares", "Anchors", "Oars"];

export default function States() {
  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger icon={<ChevronIcon />}>Stores</DropdownMenu.Trigger>
        <DropdownMenu.Content className="short">
          {stores.map((name, index) => (
            <DropdownMenu.Item key={name} disabled={index % 4 === 3}>
              {name}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <DropdownMenu.Root disabled>
        <DropdownMenu.Trigger icon={<ChevronIcon />}>At anchor</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Weigh anchor</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </>
  );
}
