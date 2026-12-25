import { NavigationMenu } from "../../../navigation-menu";
import { ChevronIcon } from "../../../navigation-menu/icons";

export default function Shelves() {
  return (
    <NavigationMenu.Root aria-label="Archive">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger icon={<ChevronIcon />}>Collections</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Root aria-label="Kinds of collection" orientation="vertical">
              <NavigationMenu.List>
                <NavigationMenu.Item>
                  <NavigationMenu.Trigger icon={<span className="site-side-sign">›</span>}>
                    Maps and charts
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content>
                    <ul className="site-rows">
                      <li>
                        <NavigationMenu.Link href="#/navigation-menu">Coastlines</NavigationMenu.Link>
                      </li>
                      <li>
                        <NavigationMenu.Link href="#/navigation-menu">Town plans</NavigationMenu.Link>
                      </li>
                    </ul>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
                <NavigationMenu.Item>
                  <NavigationMenu.Link href="#/navigation-menu">Letters</NavigationMenu.Link>
                </NavigationMenu.Item>
              </NavigationMenu.List>
              <NavigationMenu.Popup side="right" align="start" />
            </NavigationMenu.Root>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup />
    </NavigationMenu.Root>
  );
}
