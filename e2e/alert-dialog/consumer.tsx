import { AlertDialog } from "@ordreth/hollow/alert-dialog";
import { CloseIcon } from "@ordreth/hollow/alert-dialog/icons";
import { springPopup } from "@ordreth/hollow/alert-dialog/motion";
import { Dialog } from "@ordreth/hollow/dialog";

const rows = Array.from({ length: 1000 }, (_, index) => `Row ${index}`);
const long = "Administrator_with_full_access_to_billing_members_and_every_workspace_of_the_company";

export default function AlertDialogPart() {
  return (
    <div className="flex flex-wrap gap-2">
      <AlertDialog.Root>
        <AlertDialog.Trigger>AlertDialog plain</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Title>AlertDialog plain title</AlertDialog.Title>
          <AlertDialog.Description>{long}</AlertDialog.Description>
          <AlertDialog.Close>AlertDialog keep</AlertDialog.Close>
          <AlertDialog.Close aria-label="AlertDialog dismiss" icon={<CloseIcon />} />
        </AlertDialog.Content>
      </AlertDialog.Root>
      <AlertDialog.Root>
        <AlertDialog.Trigger>AlertDialog sprung</AlertDialog.Trigger>
        <AlertDialog.Content render={springPopup}>
          <AlertDialog.Title>AlertDialog sprung title</AlertDialog.Title>
          <AlertDialog.Close>AlertDialog back</AlertDialog.Close>
        </AlertDialog.Content>
      </AlertDialog.Root>
      <AlertDialog.Root>
        <AlertDialog.Trigger>AlertDialog restyled</AlertDialog.Trigger>
        {/* the app's own classes have to win over the surface */}
        <AlertDialog.Content
          className="p-10"
          aria-label="AlertDialog restyled title"
          backdrop={{ className: "bg-transparent" }}
        />
      </AlertDialog.Root>
      <AlertDialog.Root>
        <AlertDialog.Trigger>AlertDialog thousand</AlertDialog.Trigger>
        <AlertDialog.Content>
          {/* the focus goes to the first thing that takes it */}
          <AlertDialog.Close>AlertDialog top</AlertDialog.Close>
          <AlertDialog.Title>AlertDialog thousand title</AlertDialog.Title>
          {rows.map((row) => (
            <p key={row}>{row}</p>
          ))}
          <AlertDialog.Close>AlertDialog end</AlertDialog.Close>
        </AlertDialog.Content>
      </AlertDialog.Root>
      {/* asked from inside a Dialog, it has to land on top of it */}
      <Dialog.Root>
        <Dialog.Trigger>AlertDialog under</Dialog.Trigger>
        <Dialog.Content aria-label="AlertDialog under title">
          <AlertDialog.Root>
            <AlertDialog.Trigger>AlertDialog over</AlertDialog.Trigger>
            <AlertDialog.Content>
              <AlertDialog.Title>AlertDialog over title</AlertDialog.Title>
              <AlertDialog.Close>AlertDialog no</AlertDialog.Close>
            </AlertDialog.Content>
          </AlertDialog.Root>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
