// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { NavigationMenu } from ".";

const menu = (keepMounted: boolean) => (
  <NavigationMenu.Root aria-label="Site" defaultValue="seeds">
    <NavigationMenu.List>
      <NavigationMenu.Item value="seeds">
        <NavigationMenu.Trigger>Seeds</NavigationMenu.Trigger>
        <NavigationMenu.Content keepMounted={keepMounted}>
          <NavigationMenu.Link href="/beans">Beans</NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
    </NavigationMenu.List>
    <NavigationMenu.Popup />
  </NavigationMenu.Root>
);

test("renders on a server: the buttons, and no panel even when open", () => {
  const html = renderToString(menu(false));
  expect(html).toContain('data-part="navigation-menu-trigger"');
  expect(html).not.toContain("/beans");
});

test("a Content kept mounted puts its links in the server's page", () => {
  const html = renderToString(menu(true));
  expect(html).toContain('href="/beans"');
  expect(html).toContain('hidden=""');
});
