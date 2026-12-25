import { Drawer } from "@ordreth/hollow/drawer";
import { CloseIcon } from "@ordreth/hollow/drawer/icons";

const rows = Array.from({ length: 1000 }, (_, index) => `Row ${index}`);
const long = "Administrator_with_full_access_to_billing_members_and_every_workspace_of_the_company";

export default function DrawerPart() {
  return (
    <div className="flex flex-wrap gap-2">
      <Drawer.Root>
        <Drawer.Trigger>Drawer plain</Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>Drawer plain title</Drawer.Title>
          <Drawer.Description>{long}</Drawer.Description>
          <Drawer.Close>Drawer done</Drawer.Close>
          <Drawer.Close aria-label="Drawer dismiss" icon={<CloseIcon />} />
        </Drawer.Content>
      </Drawer.Root>
      <Drawer.Root swipeDirection="left">
        <Drawer.Trigger>Drawer sided</Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>Drawer sided title</Drawer.Title>
          <Drawer.Description>{long}</Drawer.Description>
        </Drawer.Content>
      </Drawer.Root>
      <Drawer.Root>
        <Drawer.Trigger>Drawer restyled</Drawer.Trigger>
        {/* the app's own classes have to win over the surface */}
        <Drawer.Content
          className="p-10"
          aria-label="Drawer restyled title"
          backdrop={{ className: "bg-transparent" }}
        />
      </Drawer.Root>
      <Drawer.Root>
        <Drawer.Trigger>Drawer thousand</Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>Drawer thousand title</Drawer.Title>
          <Drawer.Body>
            {rows.map((row) => (
              <p key={row}>{row}</p>
            ))}
          </Drawer.Body>
          <Drawer.Close>Drawer end</Drawer.Close>
        </Drawer.Content>
      </Drawer.Root>
      <div className="relative overflow-hidden">
        <Drawer.Provider>
          <Drawer.IndentBackground />
          <Drawer.Indent>
            <Drawer.Root swipeDirection="right">
              {/* not at the edge of the screen, where it would lie over the other components */}
              <Drawer.SwipeArea className="absolute w-2" />
              <Drawer.Trigger>Drawer indented</Drawer.Trigger>
              <Drawer.Content aria-label="Drawer indented title" />
            </Drawer.Root>
          </Drawer.Indent>
        </Drawer.Provider>
      </div>
    </div>
  );
}
