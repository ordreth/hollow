import { Button } from "@ordreth/hollow/button";
import { SpinnerIcon } from "@ordreth/hollow/button/icons";
import { Dialog } from "@ordreth/hollow/dialog";
import { DropdownMenu } from "@ordreth/hollow/dropdown-menu";
import { Tooltip } from "@ordreth/hollow/tooltip";
import { useState } from "react";

const long = "Administrator_with_full_access_to_billing_members_and_every_workspace_of_the_company";
const rows = Array.from({ length: 1000 }, (_, index) => `Button number ${index}`);

export default function ButtonPart() {
  const [sent, setSent] = useState(0);
  const [many, setMany] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Button plain</Button>
      <Button data-variant="primary">Button primary</Button>
      <Button data-size="small">Button small</Button>
      <Button aria-label="Button print" icon="×" />
      {/* the app's own classes have to win over the surface */}
      <Button className="rounded-none px-10">Button restyled</Button>
      <Button disabled focusableWhenDisabled aria-busy leading={<SpinnerIcon />}>
        Button busy
      </Button>
      <Button>Button {long}</Button>
      <a href="#button" data-button="">
        Button link
      </a>

      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(sent + 1);
        }}
      >
        <input aria-label="Button field" className="border" />
        {/* the form's default button: Enter in the field presses it */}
        <Button type="submit" disabled focusableWhenDisabled>
          Button stuck
        </Button>
        <span>Button sent {sent}</span>
      </form>

      <Dialog.Root>
        <Dialog.Trigger render={<Button />}>Button window</Dialog.Trigger>
        <Dialog.Content aria-label="Button window title">
          <Dialog.Close render={<Button data-variant="primary" />}>Button window done</Dialog.Close>
          <Dialog.Close aria-label="Button window cross" icon="×" render={<Button />} />
        </Dialog.Content>
      </Dialog.Root>

      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button />}>Button actions</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Button item copy</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>

      <DropdownMenu.Root>
        <DropdownMenu.Trigger render={<Button disabled focusableWhenDisabled />}>Button waiting</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Button item never</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>

      <Tooltip.Root>
        <Tooltip.Trigger render={<Button disabled focusableWhenDisabled />}>Button why</Tooltip.Trigger>
        <Tooltip.Content>Button why: nothing is chosen</Tooltip.Content>
      </Tooltip.Root>

      <Button onClick={() => setMany(!many)}>Button thousand</Button>
      {many && rows.map((row) => <Button key={row}>{row}</Button>)}
    </div>
  );
}
