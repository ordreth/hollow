import { Dialog } from "@ordreth/hollow/dialog";
import { CloseIcon } from "@ordreth/hollow/dialog/icons";
import { springPopup } from "@ordreth/hollow/dialog/motion";

const rows = Array.from({ length: 1000 }, (_, index) => `Row ${index}`);
const long = "Administrator_with_full_access_to_billing_members_and_every_workspace_of_the_company";

export default function DialogPart() {
  return (
    <div className="flex flex-wrap gap-2">
      <Dialog.Root>
        <Dialog.Trigger>Dialog plain</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>Dialog plain title</Dialog.Title>
          <Dialog.Description>{long}</Dialog.Description>
          <Dialog.Close>Dialog done</Dialog.Close>
          <Dialog.Close aria-label="Dialog dismiss" icon={<CloseIcon />} />
        </Dialog.Content>
      </Dialog.Root>
      <Dialog.Root>
        <Dialog.Trigger>Dialog sprung</Dialog.Trigger>
        <Dialog.Content render={springPopup}>
          <Dialog.Title>Dialog sprung title</Dialog.Title>
          <Dialog.Close>Dialog back</Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
      <Dialog.Root>
        <Dialog.Trigger>Dialog restyled</Dialog.Trigger>
        {/* the app's own classes have to win over the surface */}
        <Dialog.Content
          className="p-10"
          aria-label="Dialog restyled title"
          backdrop={{ className: "bg-transparent" }}
        />
      </Dialog.Root>
      <Dialog.Root>
        <Dialog.Trigger>Dialog thousand</Dialog.Trigger>
        <Dialog.Content>
          {/* the focus goes to the first thing that takes it: without this, to the button a thousand rows down */}
          <Dialog.Close aria-label="Dialog top" icon={<CloseIcon />} />
          <Dialog.Title>Dialog thousand title</Dialog.Title>
          {rows.map((row) => (
            <p key={row}>{row}</p>
          ))}
          <Dialog.Close>Dialog end</Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
