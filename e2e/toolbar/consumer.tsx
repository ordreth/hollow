import { Button } from "@ordreth/hollow/button";
import { DropdownMenu } from "@ordreth/hollow/dropdown-menu";
import { NumberField } from "@ordreth/hollow/number-field";
import { Toggle } from "@ordreth/hollow/toggle";
import { ToggleGroup } from "@ordreth/hollow/toggle-group";
import { Toolbar } from "@ordreth/hollow/toolbar";
import { Tooltip } from "@ordreth/hollow/tooltip";
import { useState } from "react";

const long = "Toolbar entry with words enough to be wider than a narrow screen, and then a few more of them";
const crowd = Array.from({ length: 500 }, (_, index) => `Toolbar no. ${index}`);

export default function ToolbarPart() {
  const [many, setMany] = useState(false);
  return (
    <>
      <Toolbar.Root aria-label="Toolbar main">
        <Toolbar.Button>Toolbar plain</Toolbar.Button>
        <Toolbar.Button className="rounded-none">Toolbar styled</Toolbar.Button>
        <Toolbar.Button disabled>Toolbar off</Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button render={<Button />}>Toolbar save</Toolbar.Button>
        <Toolbar.Button render={<Toggle />}>Toolbar pin</Toolbar.Button>
        <ToggleGroup.Root aria-label="Toolbar side">
          <ToggleGroup.Item value="left">Toolbar left</ToggleGroup.Item>
        </ToggleGroup.Root>
        <DropdownMenu.Root>
          <Toolbar.Button render={<DropdownMenu.Trigger />}>Toolbar insert</Toolbar.Button>
          <DropdownMenu.Content>
            <DropdownMenu.Item>Toolbar picture</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
        <Tooltip.Root>
          <Tooltip.Trigger render={<Toolbar.Button />}>Toolbar hinted</Tooltip.Trigger>
          <Tooltip.Content>Toolbar hint</Tooltip.Content>
        </Tooltip.Root>
        <Toolbar.Input aria-label="Toolbar find" />
        <NumberField.Root defaultValue={3}>
          <NumberField.Group>
            <NumberField.Input aria-label="Toolbar size" render={<Toolbar.Input />} />
          </NumberField.Group>
        </NumberField.Root>
        <Toolbar.Link href="#toolbar">Toolbar link</Toolbar.Link>
        <Toolbar.Button>{long}</Toolbar.Button>
      </Toolbar.Root>

      <Toolbar.Root orientation="vertical" aria-label="Toolbar upright">
        <Toolbar.Button>Toolbar top</Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button>Toolbar bottom</Toolbar.Button>
      </Toolbar.Root>

      <button type="button" onClick={() => setMany(!many)}>
        Toolbar crowd
      </button>
      {many && (
        <Toolbar.Root aria-label="Toolbar long">
          {crowd.map((name) => (
            <Toolbar.Button key={name}>{name}</Toolbar.Button>
          ))}
        </Toolbar.Root>
      )}
    </>
  );
}
