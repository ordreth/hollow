import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Field, Fieldset, Form } from "../field";
import { PasswordField, type RootProps } from ".";
import { HideIcon, ShowIcon } from "./icons";

afterEach(cleanup);

const input = (label: string) => screen.getByLabelText(label, { selector: "input" }) as HTMLInputElement;
const toggle = (name: string) => screen.getByRole("button", { name });
const press = async (element: HTMLElement) => {
  await act(async () => {
    fireEvent.click(element);
  });
};
const type = async (element: HTMLInputElement, value: string) => {
  await act(async () => {
    fireEvent.change(element, { target: { value } });
  });
};

function One({ name, ...props }: RootProps & { name: string }) {
  return (
    <PasswordField.Root {...props}>
      <PasswordField.Group>
        <PasswordField.Input aria-label={name} />
        <PasswordField.Toggle aria-label={`Show ${name}`} />
      </PasswordField.Group>
    </PasswordField.Root>
  );
}

test("the core alone names its parts, shows and hides, and leaves autofill alone while shown", async () => {
  const seen: boolean[] = [];
  render(<One name="key" onRevealedChange={(next) => seen.push(next)} />);
  const key = input("key");
  const eye = toggle("Show key");
  expect(key.dataset.part).toBe("password-field-input");
  expect(key.parentElement?.dataset.part).toBe("password-field-group");
  expect(eye.dataset.part).toBe("password-field-toggle");
  expect(eye.getAttribute("type")).toBe("button");
  expect(eye.getAttribute("aria-controls")).toBe(key.id);
  // nothing in it: a stylesheet has something to draw on
  expect(eye.childNodes).toHaveLength(0);
  expect([key.type, key.autocomplete, eye.getAttribute("aria-pressed")]).toEqual([
    "password",
    "current-password",
    "false",
  ]);

  await press(eye);
  expect([key.type, key.autocomplete, eye.getAttribute("aria-pressed")]).toEqual(["text", "off", "true"]);
  await press(eye);
  expect([key.type, key.autocomplete]).toEqual(["password", "current-password"]);
  expect(seen).toEqual([true, false]);
});

test("each sign of the toggle is there in its own state, and hidden from a screen reader", async () => {
  render(
    <PasswordField.Root>
      <PasswordField.Input aria-label="key" />
      <PasswordField.Toggle aria-label="Show key" icon={<ShowIcon />} revealedIcon={<HideIcon />} />
    </PasswordField.Root>,
  );
  const eye = toggle("Show key");
  const sign = () => eye.querySelector('[data-part="password-field-indicator"]');
  const drawn = () => sign()?.querySelector("svg")?.getAttribute("class");
  expect(sign()?.getAttribute("aria-hidden")).toBe("true");
  expect(drawn()).toContain("lucide-eye");
  expect(drawn()).not.toContain("off");
  await press(eye);
  expect(drawn()).toContain("off");
  expect(eye.querySelectorAll("svg")).toHaveLength(1);
});

test("what is typed is not written into the page", async () => {
  const seen: string[] = [];
  const { container } = render(
    <PasswordField.Root defaultRevealed>
      <PasswordField.Input aria-label="key" onValueChange={(value) => seen.push(value)} />
    </PasswordField.Root>,
  );
  await type(input("key"), "hunter2");
  expect(seen).toEqual(["hunter2"]);
  expect(container.innerHTML).not.toContain("hunter2");
});

test("a Field names, describes, checks and sends it, and sending hides it again", async () => {
  let sent: unknown;
  render(
    <Form
      onFormSubmit={(values) => {
        sent = values;
      }}
    >
      <Field.Root name="secret">
        <Field.Label>Secret</Field.Label>
        <PasswordField.Root>
          <PasswordField.Group>
            <PasswordField.Input required />
            <PasswordField.Toggle aria-label="Show secret" />
          </PasswordField.Group>
        </PasswordField.Root>
        <Field.Description>Say friend.</Field.Description>
        <Field.Error match="valueMissing">It is needed.</Field.Error>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const secret = input("Secret");
  const described = () =>
    (secret.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent);
  expect(secret.name).toBe("secret");
  expect(toggle("Show secret").getAttribute("aria-controls")).toBe(secret.id);
  expect(described()).toEqual(["Say friend."]);

  await press(toggle("Show secret"));
  await press(toggle("Send"));
  expect(sent).toBeUndefined();
  expect(secret.getAttribute("aria-invalid")).toBe("true");
  expect(secret.parentElement?.hasAttribute("data-invalid")).toBe(true);
  expect(described()).toContain("It is needed.");
  expect(document.activeElement).toBe(secret);
  expect(secret.type).toBe("password");

  await type(secret, "mellon");
  await press(toggle("Show secret"));
  await press(toggle("Send"));
  expect(sent).toEqual({ secret: "mellon" });
  expect(secret.type).toBe("password");
});

test("resetting a form brings back how it started", async () => {
  render(
    <form aria-label="Plain">
      <One name="key" defaultRevealed />
      <button type="reset">Again</button>
    </form>,
  );
  await press(toggle("Show key"));
  expect(input("key").type).toBe("password");
  await press(toggle("Again"));
  expect(input("key").type).toBe("text");
});

test("a disabled Field or Fieldset disables the input and the toggle", () => {
  render(
    <>
      <Field.Root disabled>
        <One name="alone" />
      </Field.Root>
      <Fieldset.Root disabled>
        <Fieldset.Legend>Closed</Fieldset.Legend>
        <One name="grouped" />
      </Fieldset.Root>
    </>,
  );
  for (const name of ["alone", "grouped"]) {
    expect(input(name).disabled).toBe(true);
    expect((toggle(`Show ${name}`) as HTMLButtonElement).disabled).toBe(true);
  }
});
