import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { motion } from "motion/react";
import { ChevronIcon } from "../../internal/icons";
import { grouped } from "../components";
import { link } from "../router";

// One button per group: the whole collection does not fit in a line.
export function Nav({ route }: { route: string }) {
  return (
    <NavigationMenu.Root aria-label="Components">
      <NavigationMenu.List className="nav-groups">
        {grouped.map(([group, members]) => (
          <NavigationMenu.Item key={group}>
            <NavigationMenu.Trigger>
              {group}
              <ChevronIcon />
              {members.some(({ slug }) => slug === route) && <motion.i layoutId="here" />}
            </NavigationMenu.Trigger>
            <NavigationMenu.Content className="nav-panel">
              {members.map(({ slug, name, line, doc }) => (
                <NavigationMenu.Link
                  key={slug}
                  active={route === slug}
                  closeOnClick
                  aria-describedby={`nav-${slug}`}
                  data-planned={!doc || undefined}
                  render={<a {...link(slug)} />}
                >
                  <span>
                    {name}
                    {!doc && <span className="sr-only"> (planned)</span>}
                  </span>
                  <small id={`nav-${slug}`} aria-hidden="true">
                    {line}
                  </small>
                </NavigationMenu.Link>
              ))}
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner className="nav-positioner" sideOffset={12} collisionPadding={8}>
          <NavigationMenu.Popup className="nav-popup">
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
