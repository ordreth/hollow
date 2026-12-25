import { ChevronDown, Link2, PencilLine } from "lucide-react";
import { Button } from "../../../button";
import { Dialog } from "../../../dialog";
import { DropdownMenu } from "../../../dropdown-menu";
import { Tooltip } from "../../../tooltip";

export default function Triggers() {
  return (
    <>
      <Dialog.Root>
        <Dialog.Trigger render={<Button leading={<PencilLine size="1em" />} />}>Rename file</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>Rename the file?</Dialog.Title>
          <Dialog.Description>Links to it keep working.</Dialog.Description>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: "0.5rem" }}>
            <Dialog.Close render={<Button data-variant="quiet" />}>Keep the name</Dialog.Close>
            <Dialog.Close render={<Button data-variant="primary" />}>Rename it</Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Root>

      <DropdownMenu.Root>
        <DropdownMenu.Trigger icon={<ChevronDown size="1em" />} render={<Button />}>
          File actions
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
          <DropdownMenu.Item>Move to archive</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>

      <Tooltip.Root>
        <Tooltip.Trigger render={<Button aria-label="Copy link" icon={<Link2 size="1em" />} />} />
        <Tooltip.Content>Copy link</Tooltip.Content>
      </Tooltip.Root>
    </>
  );
}
