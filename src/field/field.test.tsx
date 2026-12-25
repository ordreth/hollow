import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, expect, test } from "vitest";
import { Combobox } from "../combobox";
import { Select } from "../select";
import { Field, Fieldset, Form } from ".";

afterEach(cleanup);

const described = (control: Element) =>
  (control.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .filter(Boolean)
    .map((id) => document.getElementById(id)?.textContent);

const press = async (name: string) => {
  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name }));
  });
};

test("the core alone names, describes and marks its control", async () => {
  render(
    <Form>
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Field.Input type="email" required />
        <Field.Description>For the receipt.</Field.Description>
        <Field.Error match="valueMissing">Say where to send it.</Field.Error>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Email" });
  expect(input.name).toBe("email");
  expect(input.dataset.part).toBe("field-input");
  expect(described(input)).toEqual(["For the receipt."]);
  expect(screen.queryByText("Say where to send it.")).toBeNull();

  await press("Send");
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(described(input).sort()).toEqual(["For the receipt.", "Say where to send it."]);
  expect(document.activeElement).toBe(input);
});

test("Textarea is a textarea, and takes part like any control", async () => {
  let sent: unknown;
  render(
    <Form
      onFormSubmit={(values) => {
        sent = values;
      }}
    >
      <Field.Root name="notes" validate={(value) => (String(value).length < 5 ? "Say a little more." : null)}>
        <Field.Label>Notes</Field.Label>
        <Field.Textarea rows={4} defaultValue="Hi" />
        <Field.Error />
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const area = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Notes" });
  expect(area.tagName).toBe("TEXTAREA");
  expect(area.rows).toBe(4);
  expect(area.value).toBe("Hi");

  await press("Send");
  expect(screen.getByText("Say a little more.").dataset.part).toBe("field-error");
  expect(sent).toBeUndefined();

  // Enter is a new line here, so nothing is committed by it
  fireEvent.change(area, { target: { value: "Hello there" } });
  await press("Send");
  expect(screen.queryByText("Say a little more.")).toBeNull();
  expect(sent).toEqual({ notes: "Hello there" });
});

test("errors from a server are shown by the field of their name", () => {
  render(
    <Form errors={{ user: "That name is taken." }}>
      <Field.Root name="user">
        <Field.Label>User</Field.Label>
        <Field.Input />
        <Field.Error />
      </Field.Root>
    </Form>,
  );
  const input = screen.getByRole("textbox", { name: "User" });
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(described(input)).toEqual(["That name is taken."]);
  fireEvent.change(input, { target: { value: "another" } });
  expect(input.getAttribute("aria-invalid")).toBeNull();
});

test("Validity hands over the state of the control", async () => {
  render(
    <Field.Root validationMode="onChange">
      <Field.Label>Code</Field.Label>
      <Field.Input />
      <Field.Validity>{({ value }) => <output>{String(value ?? "").length} of 6</output>}</Field.Validity>
    </Field.Root>,
  );
  await act(async () => {
    fireEvent.change(screen.getByRole("textbox", { name: "Code" }), { target: { value: "abc" } });
  });
  expect(screen.getByRole("status").textContent).toBe("3 of 6");
});

test("a Fieldset is a group named by its legend, and disables what is in it", () => {
  render(
    <Fieldset.Root disabled>
      <Fieldset.Legend>Address</Fieldset.Legend>
      <Field.Root>
        <Field.Label>Street</Field.Label>
        <Field.Input />
      </Field.Root>
    </Fieldset.Root>,
  );
  expect(screen.getByRole("group", { name: "Address" }).dataset.part).toBe("fieldset-root");
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Street" });
  expect(input.disabled).toBe(true);
  expect(input.hasAttribute("data-disabled")).toBe(true);
});

const fruits = ["Apple", "Banana"];

const select = (error: ReactNode = <Field.Error match="valueMissing">Pick a fruit.</Field.Error>) => (
  <Field.Root name="fruit">
    <Field.Label nativeLabel={false} render={<div />}>
      Fruit
    </Field.Label>
    <Select.Root required>
      <Select.Trigger>
        <Select.Value placeholder="Pick one" />
      </Select.Trigger>
      <Select.Content>
        {fruits.map((fruit) => (
          <Select.Item key={fruit} value={fruit}>
            {fruit}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
    <Field.Description>One a day.</Field.Description>
    {error}
  </Field.Root>
);

const combobox = (error: ReactNode = <Field.Error match="valueMissing">Pick a city.</Field.Error>) => (
  <Field.Root name="city">
    <Field.Label>City</Field.Label>
    <Combobox.Root items={["Lisbon", "Recife"]} required>
      <Combobox.Input />
      <Combobox.Content>
        <Combobox.List>
          {(city: string) => (
            <Combobox.Item key={city} value={city}>
              {city}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
    <Field.Description>Where to.</Field.Description>
    {error}
  </Field.Root>
);

test("a Select and a Combobox in a Field are named, described, validated and submitted", async () => {
  let sent: unknown;
  const { container } = render(
    <Form
      onFormSubmit={(values) => {
        sent = values;
      }}
    >
      {select()}
      {combobox()}
      <button type="submit">Send</button>
    </Form>,
  );
  const fruit = screen.getByRole("combobox", { name: "Fruit" });
  const city = screen.getByRole<HTMLInputElement>("combobox", { name: "City" });
  expect(described(fruit)).toEqual(["One a day."]);
  expect(described(city)).toEqual(["Where to."]);

  await press("Send");
  expect(sent).toBeUndefined();
  for (const control of [fruit, city]) {
    expect(control.getAttribute("aria-invalid")).toBe("true");
    expect(control.hasAttribute("data-invalid")).toBe(true);
  }
  expect(described(fruit)).toContain("Pick a fruit.");
  expect(described(city)).toContain("Pick a city.");
  expect(document.activeElement).toBe(fruit);

  await act(async () => {
    fireEvent.keyDown(fruit, { key: "ArrowDown" });
  });
  const banana = screen.getByRole("option", { name: "Banana" });
  await act(async () => {
    banana.focus();
    fireEvent.keyDown(banana, { key: "Enter" });
    fireEvent.click(banana);
  });
  await act(async () => {
    fireEvent.keyDown(city, { key: "ArrowDown" });
  });
  await act(async () => {
    fireEvent.click(screen.getByRole("option", { name: "Recife" }));
  });
  expect(screen.queryByText("Pick a fruit.")).toBeNull();
  expect(screen.queryByText("Pick a city.")).toBeNull();

  await press("Send");
  expect(sent).toEqual({ fruit: "Banana", city: "Recife" });
  // and as the browser itself would send them
  const data = new FormData(container.querySelector("form") as HTMLFormElement);
  expect([data.get("fruit"), data.get("city")]).toEqual(["Banana", "Recife"]);
});

// only an Error with no `match` shows what a server says
test("an error from a server marks a Select and a Combobox too", () => {
  render(
    <Form errors={{ fruit: "Out of season.", city: "No flights." }}>
      {select(<Field.Error />)}
      {combobox(<Field.Error />)}
    </Form>,
  );
  for (const [name, error] of [
    ["Fruit", "Out of season."],
    ["City", "No flights."],
  ] as const) {
    const control = screen.getByRole("combobox", { name });
    expect(control.getAttribute("aria-invalid")).toBe("true");
    expect(described(control)).toContain(error);
  }
});

test("a disabled Field disables a Select and a Combobox in it", () => {
  render(
    <Fieldset.Root disabled>
      {select()}
      {combobox()}
    </Fieldset.Root>,
  );
  expect(screen.getByRole("combobox", { name: "Fruit" }).hasAttribute("data-disabled")).toBe(true);
  expect(screen.getByRole<HTMLInputElement>("combobox", { name: "City" }).disabled).toBe(true);
});

test("several values, and a Combobox behind a button, work in a Field too", async () => {
  let sent: unknown;
  const cities = ["Lisbon", "Recife"];
  const list = (
    <Combobox.List>
      {(city: string) => (
        <Combobox.Item key={city} value={city}>
          {city}
        </Combobox.Item>
      )}
    </Combobox.List>
  );
  render(
    <Form
      onFormSubmit={(values) => {
        sent = values;
      }}
    >
      <Field.Root name="visited">
        <Field.Label>Visited</Field.Label>
        <Combobox.Root multiple items={cities} defaultValue={[...cities]}>
          <Combobox.Input />
        </Combobox.Root>
      </Field.Root>
      <Field.Root name="home">
        <Field.Label nativeLabel={false} render={<div />}>
          Home
        </Field.Label>
        <Combobox.Root items={cities} required>
          <Combobox.Trigger>
            <Combobox.Value placeholder="None" />
          </Combobox.Trigger>
          <Combobox.Content aria-label="Pick a city">
            <Combobox.Input aria-label="Search" />
            {list}
          </Combobox.Content>
        </Combobox.Root>
        <Field.Description>Where you live.</Field.Description>
        <Field.Error match="valueMissing">Pick one.</Field.Error>
      </Field.Root>
      <button type="submit">Send</button>
    </Form>,
  );
  const home = screen.getByRole("combobox", { name: "Home" });
  await press("Send");
  expect(sent).toBeUndefined();
  expect(home.getAttribute("aria-invalid")).toBe("true");
  expect(described(home)).toEqual(["Where you live.", "Pick one."]);

  await act(async () => {
    fireEvent.click(home);
  });
  await act(async () => {
    fireEvent.click(screen.getByRole("option", { name: "Recife" }));
  });
  await press("Send");
  expect(sent).toEqual({ visited: cities, home: "Recife" });
});
