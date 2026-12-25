// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { PreviewCard } from ".";

test("renders on a server: the link, and no card even when open", () => {
  const html = renderToString(
    <PreviewCard.Root defaultOpen>
      <PreviewCard.Trigger href="/tides">Tides</PreviewCard.Trigger>
      <PreviewCard.Content>Only for a browser</PreviewCard.Content>
    </PreviewCard.Root>,
  );
  expect(html).toContain('href="/tides"');
  expect(html).toContain('data-part="preview-card-trigger"');
  expect(html).not.toContain("Only for a browser");
});
