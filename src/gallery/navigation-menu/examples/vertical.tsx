import { NavigationMenu } from "../../../navigation-menu";

const rooms = {
  "Reading room": ["Quiet desks", "Today's papers"],
  Workshop: ["Borrow a tool", "Saturday repairs"],
};

export default function Sidebar() {
  return (
    <NavigationMenu.Root aria-label="Library house" orientation="vertical" className="site-side">
      <NavigationMenu.List>
        {Object.entries(rooms).map(([room, links]) => (
          <NavigationMenu.Item key={room}>
            <NavigationMenu.Trigger icon={<span className="site-side-sign">›</span>}>{room}</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <ul className="site-rows">
                {links.map((name) => (
                  <li key={name}>
                    <NavigationMenu.Link href="#/navigation-menu" closeOnClick>
                      {name}
                    </NavigationMenu.Link>
                  </li>
                ))}
              </ul>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
        <NavigationMenu.Item>
          <NavigationMenu.Trigger disabled>Attic, being repaired</NavigationMenu.Trigger>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      {/* beside a vertical list, the popup opens sideways */}
      <NavigationMenu.Popup side="right" align="start" />
    </NavigationMenu.Root>
  );
}
