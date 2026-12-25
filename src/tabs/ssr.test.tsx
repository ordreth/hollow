// @vitest-environment node
import { CSPProvider } from "@base-ui/react/csp-provider";
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { type IndicatorProps, Tabs } from ".";

const page = (indicator?: IndicatorProps) => (
  <Tabs.Root defaultValue="sea">
    <Tabs.List aria-label="Coast">
      <Tabs.Tab value="shore">Shore</Tabs.Tab>
      <Tabs.Tab value="sea">Sea</Tabs.Tab>
      <Tabs.Indicator {...indicator} />
    </Tabs.List>
    <Tabs.Panel value="shore">Sand.</Tabs.Panel>
    <Tabs.Panel value="sea">Salt.</Tabs.Panel>
  </Tabs.Root>
);

test("renders on a server, with the chosen panel, no style attribute and no script", () => {
  const html = renderToString(page());
  expect(html).toContain('role="tablist"');
  expect(html.match(/role="tab"/g)).toHaveLength(2);
  expect(html.match(/aria-selected="true"/g)).toHaveLength(1);
  expect(html).toContain("Salt.");
  expect(html).not.toContain("Sand.");
  // hidden until there is a layout to measure
  expect(html).toMatch(/<span[^>]*hidden=""[^>]*data-part="tabs-indicator"|data-part="tabs-indicator"[^>]*hidden=""/);
  // what a strict Content Security Policy would refuse
  expect(html).not.toContain("style=");
  expect(html).not.toContain("<script");
});

test("renderBeforeHydration adds an inline script, which takes the provider's nonce", () => {
  expect(renderToString(page({ renderBeforeHydration: true }))).toContain("<script>");
  const html = renderToString(<CSPProvider nonce="tide">{page({ renderBeforeHydration: true })}</CSPProvider>);
  expect(html).toContain('<script nonce="tide">');
});
