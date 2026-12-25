import { useState } from "react";
import { NavigationMenu } from "../../../navigation-menu";
import { ChevronIcon } from "../../../navigation-menu/icons";

export default function Why() {
  const [open, setOpen] = useState<string | null>(null);
  const [why, setWhy] = useState("not yet asked");
  return (
    <div className="site-why">
      <NavigationMenu.Root
        aria-label="Allotments"
        value={open}
        onValueChange={(next, { reason }) => {
          setOpen(next);
          setWhy(reason);
        }}
      >
        <NavigationMenu.List>
          {["Plots", "Meetings"].map((name) => (
            <NavigationMenu.Item key={name} value={name}>
              <NavigationMenu.Trigger icon={<ChevronIcon />}>{name}</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <ul className="site-rows">
                  <li>
                    <NavigationMenu.Link href="#/navigation-menu" closeOnClick>
                      {name} this spring
                    </NavigationMenu.Link>
                  </li>
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ))}
        </NavigationMenu.List>
        <NavigationMenu.Popup />
      </NavigationMenu.Root>
      <output>
        {open ?? "Closed"}: {why}
      </output>
    </div>
  );
}
