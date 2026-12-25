// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Accordion } from ".";
import { ChevronIcon } from "./icons";

test("renders on a server, with no DOM", () => {
  const html = renderToString(
    <Accordion.Root defaultValue={["open"]}>
      {["open", "shut"].map((value) => (
        <Accordion.Item key={value} value={value}>
          <Accordion.Header>
            <Accordion.Trigger icon={<ChevronIcon />}>The {value} one</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>Inside the {value} one</Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>,
  );
  expect(html).toContain('data-part="accordion-root"');
  expect(html).toContain('data-part="accordion-icon"');
  expect(html).toContain('aria-expanded="true"');
  expect(html).toContain("Inside the <!-- -->open");
  expect(html).not.toContain("Inside the <!-- -->shut");
});
