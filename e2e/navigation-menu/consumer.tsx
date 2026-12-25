import { NavigationMenu } from "@ordreth/hollow/navigation-menu";
import { ChevronIcon } from "@ordreth/hollow/navigation-menu/icons";
import { springPopup } from "@ordreth/hollow/navigation-menu/motion";
import { useState } from "react";

const long = `The whole catalogue, ${"unbrokenword".repeat(8)} and everything that is on the shelves`;
const crowd = Array.from({ length: 500 }, (_, index) => `NavigationMenu no. ${index}`);

function Panel({ name, links }: { name: string; links: string[] }) {
  return (
    <NavigationMenu.Item>
      <NavigationMenu.Trigger icon={<ChevronIcon />}>{name}</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        {links.map((words) => (
          <NavigationMenu.Link key={words} href="#navigation-menu">
            {words}
          </NavigationMenu.Link>
        ))}
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  );
}

export default function NavigationMenuPart() {
  const [many, setMany] = useState(false);
  return (
    <>
      <NavigationMenu.Root aria-label="NavigationMenu plain">
        <NavigationMenu.List>
          <Panel name="NavigationMenu first" links={["NavigationMenu one", "NavigationMenu two"]} />
          <Panel name="NavigationMenu second" links={["NavigationMenu three"]} />
          <NavigationMenu.Item>
            <NavigationMenu.Link href="#navigation-menu" active>
              NavigationMenu here
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Popup>
          <NavigationMenu.Arrow />
        </NavigationMenu.Popup>
      </NavigationMenu.Root>

      <NavigationMenu.Root aria-label="NavigationMenu sprung">
        <NavigationMenu.List>
          <Panel name="NavigationMenu spring" links={["NavigationMenu four"]} />
        </NavigationMenu.List>
        <NavigationMenu.Popup render={springPopup} />
      </NavigationMenu.Root>

      <NavigationMenu.Root aria-label="NavigationMenu styled">
        <NavigationMenu.List>
          <NavigationMenu.Item>
            <NavigationMenu.Trigger className="rounded-none px-8">NavigationMenu dressed</NavigationMenu.Trigger>
            <NavigationMenu.Content className="p-8">Styled by the app</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Popup />
      </NavigationMenu.Root>

      <div className="flex justify-end">
        <NavigationMenu.Root aria-label="NavigationMenu wordy">
          <NavigationMenu.List>
            <Panel name="NavigationMenu broad" links={[long]} />
          </NavigationMenu.List>
          <NavigationMenu.Popup />
        </NavigationMenu.Root>
      </div>

      <button type="button" onClick={() => setMany(!many)}>
        NavigationMenu crowd
      </button>
      {many && (
        <NavigationMenu.Root aria-label="NavigationMenu crowded">
          <NavigationMenu.List>
            <Panel name="NavigationMenu all of them" links={crowd} />
          </NavigationMenu.List>
          <NavigationMenu.Popup />
        </NavigationMenu.Root>
      )}
    </>
  );
}
