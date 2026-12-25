import { NavigationMenu } from "../../../navigation-menu";
import { ChevronIcon } from "../../../navigation-menu/icons";
import { springPopup } from "../../../navigation-menu/motion";

const seeds = [
  ["Vegetables", "Beans, squash and hardy greens"],
  ["Herbs", "For the pot and the windowsill"],
  ["Flowers", "What the bees come back for"],
  ["Grains", "Old wheats and a black barley"],
];
const guides = ["When to sow", "Saving your own", "Poor soil", "Short summers"];

export default function SeedLibrary() {
  return (
    <NavigationMenu.Root aria-label="Seed library">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger icon={<ChevronIcon />}>Seeds</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <ul className="site-cards">
              {seeds.map(([name, words]) => (
                <li key={name}>
                  <NavigationMenu.Link href="#/navigation-menu" closeOnClick>
                    <b>{name}</b>
                    <span>{words}</span>
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger icon={<ChevronIcon />}>Growing</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <ul className="site-rows">
              {guides.map((name) => (
                <li key={name}>
                  <NavigationMenu.Link href="#/navigation-menu" closeOnClick>
                    {name}
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#/navigation-menu" active>
            Opening hours
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup render={springPopup}>
        <NavigationMenu.Arrow />
      </NavigationMenu.Popup>
    </NavigationMenu.Root>
  );
}
