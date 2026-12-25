// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Avatar } from ".";

test("renders on a server, with no DOM: the fallback, and no request for the picture", () => {
  const html = renderToString(
    <Avatar.Root>
      <Avatar.Image src="/face.png" alt="Mira Stone" />
      <Avatar.Fallback>MS</Avatar.Fallback>
    </Avatar.Root>,
  );
  expect(html).toContain('data-part="avatar-root"');
  expect(html).toContain('data-part="avatar-fallback"');
  expect(html).not.toContain("<img");
  expect(html).not.toContain("/face.png");
});
