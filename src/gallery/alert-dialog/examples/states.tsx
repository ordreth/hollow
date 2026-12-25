import { AlertDialog } from "../../../alert-dialog";
import { CloseIcon } from "../../../alert-dialog/icons";

export default function States() {
  return (
    <>
      <AlertDialog.Root>
        <AlertDialog.Trigger disabled>Disabled</AlertDialog.Trigger>
      </AlertDialog.Root>

      <AlertDialog.Root>
        <AlertDialog.Trigger>No title shown</AlertDialog.Trigger>
        {/* the name a title would have given */}
        <AlertDialog.Content aria-label="Session expired">
          <p style={{ marginBlockEnd: "1rem" }}>Sign in again to carry on.</p>
          <AlertDialog.Close>Sign in</AlertDialog.Close>
        </AlertDialog.Content>
      </AlertDialog.Root>

      <AlertDialog.Root>
        <AlertDialog.Trigger>With a cross</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Title>Turn off backups?</AlertDialog.Title>
          <AlertDialog.Description>Nothing new is copied until you turn them on again.</AlertDialog.Description>
          <AlertDialog.Close>Turn them off</AlertDialog.Close>
          {/* one more way to say no; last, so the focus does not start on it */}
          <AlertDialog.Close aria-label="Leave backups on" icon={<CloseIcon />} />
        </AlertDialog.Content>
      </AlertDialog.Root>

      <AlertDialog.Root>
        <AlertDialog.Trigger render={<button type="button" style={{ borderRadius: "999px" }} />}>
          Your own button
        </AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Title>Rendered by you</AlertDialog.Title>
          <AlertDialog.Description>render swaps the element and keeps the behaviour.</AlertDialog.Description>
          <AlertDialog.Close>Understood</AlertDialog.Close>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </>
  );
}
