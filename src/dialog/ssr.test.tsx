// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Dialog } from ".";

test("renders on a server: the trigger, and nothing of the closed popup", () => {
  const html = renderToString(
    <Dialog.Root>
      <Dialog.Trigger>Rename</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Rename the file</Dialog.Title>
      </Dialog.Content>
    </Dialog.Root>,
  );
  expect(html).toContain('data-part="dialog-trigger"');
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).not.toContain("Rename the file");
});
