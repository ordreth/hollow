import { useState } from "react";
import { NavigationMenu } from "../../navigation-menu";
import { ChevronIcon } from "../../navigation-menu/icons";
import { springPopup } from "../../navigation-menu/motion";
import { Stage, usePosition } from "../ui/Stage";

const panels = { Harbour: ["Berths", "Fuel and water"], Lessons: ["Knots", "Night sailing"] };

export function Playground() {
  const position = usePosition("center");
  const { side, align, sideOffset } = position;
  const [on, setOn] = useState({ surface: true, arrow: true, icons: true, motion: true, vertical: false });
  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const orientation = on.vertical ? "vertical" : "horizontal";

  const code = [
    'import { NavigationMenu } from "@ordreth/hollow/navigation-menu";',
    on.surface && 'import "@ordreth/hollow/navigation-menu/navigation-menu.css";',
    on.icons && 'import { ChevronIcon } from "@ordreth/hollow/navigation-menu/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/navigation-menu/motion";',
    "",
    `<NavigationMenu.Root aria-label="Club"${on.vertical ? ' orientation="vertical"' : ""}>`,
    "  <NavigationMenu.List>",
    "    <NavigationMenu.Item>",
    `      <NavigationMenu.Trigger${on.icons ? " icon={<ChevronIcon />}" : ""}>Harbour</NavigationMenu.Trigger>`,
    "      <NavigationMenu.Content>",
    '        <NavigationMenu.Link href="/berths">Berths</NavigationMenu.Link>',
    "      </NavigationMenu.Content>",
    "    </NavigationMenu.Item>",
    "  </NavigationMenu.List>",
    `  <NavigationMenu.Popup side="${side}" align="${align}" sideOffset={${sideOffset}}${on.motion ? " render={springPopup}" : ""}>`,
    on.arrow && "    <NavigationMenu.Arrow />",
    "  </NavigationMenu.Popup>",
    "</NavigationMenu.Root>",
  ];

  return (
    <Stage
      name="navigation menu"
      position={position}
      layers={on}
      onLayer={(layer, value) => setOn({ ...on, [layer]: value })}
      code={code}
    >
      {(boundary) => (
        <NavigationMenu.Root {...bare} aria-label="Sailing club" orientation={orientation}>
          <NavigationMenu.List {...bare}>
            {Object.entries(panels).map(([name, links]) => (
              <NavigationMenu.Item key={name}>
                <NavigationMenu.Trigger {...bare} icon={on.icons && <ChevronIcon />}>
                  {name}
                </NavigationMenu.Trigger>
                <NavigationMenu.Content {...bare}>
                  <ul className="site-rows">
                    {links.map((words) => (
                      <li key={words}>
                        <NavigationMenu.Link {...bare} href="#/navigation-menu" closeOnClick>
                          {words}
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
          <NavigationMenu.Popup
            {...bare}
            {...(on.motion && { render: springPopup })}
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionBoundary={boundary ?? "clipping-ancestors"}
            collisionPadding={8}
          >
            {on.arrow && <NavigationMenu.Arrow {...bare} />}
          </NavigationMenu.Popup>
        </NavigationMenu.Root>
      )}
    </Stage>
  );
}
