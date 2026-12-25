// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { AlertDialog } from ".";

test("renders on a server: the trigger, and nothing of the closed popup", () => {
  const html = renderToString(
    <AlertDialog.Root>
      <AlertDialog.Trigger>Delete</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Title>Delete the file?</AlertDialog.Title>
      </AlertDialog.Content>
    </AlertDialog.Root>,
  );
  expect(html).toContain('data-part="alert-dialog-trigger"');
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).not.toContain("Delete the file?");
});
