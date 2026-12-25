# Components

The smallest use of each component, its layers and what is worth knowing before you use it. The gallery
shows them running (`pnpm run dev`). Styling and the Content Security Policy are in the [README](../README.md).

## Select

The core: behaviour and accessibility, no styles.

```tsx
import { Select } from "@ordreth/hollow/select";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
];

export function Fruit() {
  return (
    <Select.Root items={fruits}>
      <Select.Label>Fruit</Select.Label>
      <Select.Trigger>
        <Select.Value placeholder="Pick a fruit" />
      </Select.Trigger>
      <Select.Content>
        {fruits.map(({ value, label }) => (
          <Select.Item key={value} value={value}>
            {label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}
```

To group options, wrap them in `Select.Group`, name each group with `Select.GroupLabel` and, if you want a line
between them, add `Select.Separator`.

Add the base styles with one import, and restyle them through the `--ui-*` variables:

```ts
import "@ordreth/hollow/select/select.css";
```

With Tailwind, import them from your CSS, after Tailwind. Imported first, its reset wins over them:

```css
@import "tailwindcss";
@import "@ordreth/hollow/select/select.css";
```

Set the variables in a `:root` rule outside any layer (or in `components` or `utilities`). The colours are light
unless you set `color-scheme: light dark` there to follow the system.

Attach layers where you need them (`motion` and `lucide-react` are optional peer dependencies):

```tsx
import { CheckIcon, ChevronIcon } from "@ordreth/hollow/select/icons";
import { springPopup } from "@ordreth/hollow/select/motion";

<Select.Trigger icon={<ChevronIcon />}>
  <Select.Value />
</Select.Trigger>
<Select.Content render={springPopup}>
  <Select.Item value="apple" indicator={<CheckIcon />}>
    Apple
  </Select.Item>
</Select.Content>
```

`Select` and its icons can be used straight from a server component. `springPopup` is a function, which React does not
pass from server to client: use it in a client component.

## Combobox

Type to narrow a list, then pick. The core, again with no styles:

```tsx
"use client";

import { Combobox } from "@ordreth/hollow/combobox";

const fruits = ["Apple", "Banana", "Cherry"];

export function Fruit() {
  return (
    <Combobox.Root items={fruits}>
      <label htmlFor="fruit">Fruit</label>
      <Combobox.Input id="fruit" />
      <Combobox.Content>
        <Combobox.Empty>No match.</Combobox.Empty>
        <Combobox.List>
          {(fruit: string) => (
            <Combobox.Item key={fruit} value={fruit}>
              {fruit}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}
```

`Combobox.List` is given a function, so it belongs in a client component.

- An `Input` in the page is named by a `<label>`, `Field.Label` or `aria-label`. `Combobox.Label` is for the other
  shape: a `Trigger` in the page and the `Input` inside `Content`. There, name the input and the popup too.
- `Combobox.InputGroup` puts the input, `Clear` and `Trigger` in one box. Give the two buttons an `aria-label`.
- With `multiple`, draw what is chosen with `Chips`, `Chip` and `ChipRemove`, from the list that `Value` hands you.

Its layers work like those of `Select`:

```tsx
import "@ordreth/hollow/combobox/combobox.css";
import { CheckIcon, ChevronIcon, CloseIcon } from "@ordreth/hollow/combobox/icons";
import { springPopup } from "@ordreth/hollow/combobox/motion";
```

## Dialog

A window over the page, until it is answered. The core, with no styles:

```tsx
import { Dialog } from "@ordreth/hollow/dialog";

export function Archive() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Archive project</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Archive this project?</Dialog.Title>
        <Dialog.Description>You can bring it back later.</Dialog.Description>
        <Dialog.Close>Keep it</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
}
```

- `Dialog.Title` names the dialog. Without one, give `Dialog.Content` an `aria-label`.
- `Dialog.Content` draws the backdrop too: `backdrop={null}` leaves it out, as for a dialog that is not modal.
- `Dialog.Close` takes an `icon`; with nothing else in it, give it an `aria-label`.

```tsx
import "@ordreth/hollow/dialog/dialog.css";
import { CloseIcon } from "@ordreth/hollow/dialog/icons";
import { springPopup } from "@ordreth/hollow/dialog/motion";
```

## Tooltip

A few words about a control. The core, with no styles:

```tsx
import { Tooltip } from "@ordreth/hollow/tooltip";

export function Bold() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger aria-label="Bold">B</Tooltip.Trigger>
      <Tooltip.Content>Bold</Tooltip.Content>
    </Tooltip.Root>
  );
}
```

A tooltip is for people who see the screen and use a mouse or keyboard. It does not open on touch and is not tied to
its trigger for screen readers, so the trigger's own name (text or `aria-label`) has to say what the tooltip says.
Keep anything a person needs out of it.

- `Tooltip.Provider` shares delays: once one tooltip has shown, its neighbours open at once.
- `Tooltip.Arrow` goes inside `Content`.
- To share one tooltip between triggers, join them with `Tooltip.createHandle()`; `Tooltip.Viewport` animates the
  change of words. Make the handle in a client component.

```tsx
import "@ordreth/hollow/tooltip/tooltip.css";
import { springPopup } from "@ordreth/hollow/tooltip/motion";
```

## DropdownMenu

Actions behind one button. The core, with no styles:

```tsx
import { DropdownMenu } from "@ordreth/hollow/dropdown-menu";

export function Actions() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>Actions</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item onClick={() => alert("Renamed")}>Rename</DropdownMenu.Item>
        <DropdownMenu.LinkItem href="/help">Help</DropdownMenu.LinkItem>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
```

- `CheckboxItem` and `RadioGroup` with `RadioItem` keep the menu open; `indicator` shows which are on.
- `GroupLabel` names the `Group` or `RadioGroup` it is in.
- A submenu is `Submenu` around a `SubmenuTrigger` and another `Content`.
- To share one menu between triggers, join them with `DropdownMenu.createHandle()`. Make the handle in a client
  component.

```tsx
import "@ordreth/hollow/dropdown-menu/dropdown-menu.css";
import { CheckIcon, ChevronIcon, SubmenuIcon } from "@ordreth/hollow/dropdown-menu/icons";
import { springPopup } from "@ordreth/hollow/dropdown-menu/motion";
```

## Toast

News that arrives and leaves. The core, with no styles:

```tsx
import { Toast } from "@ordreth/hollow/toast";

function Toasts() {
  return Toast.useToastManager().toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
        <Toast.Close aria-label="Dismiss">×</Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}

function Save() {
  const { add } = Toast.useToastManager();
  return (
    <button type="button" onClick={() => add({ title: "Saved" })}>
      Save
    </button>
  );
}

export function App() {
  return (
    <Toast.Provider>
      <Save />
      <Toast.Viewport>
        <Toasts />
      </Toast.Viewport>
    </Toast.Provider>
  );
}
```

A toast leaves after five seconds, but waits while it is pointed at or focused. F6 moves to the toasts and Escape
dismisses the focused one.

- `add` takes `type`, `priority: "high"` to be announced at once, `timeout: 0` to stay, and `actionProps` for
  `Toast.Action`.
- `promise` follows one with a single toast; `update` and `close` take the id `add` returned.
- Outside React, make a manager with `Toast.createToastManager()` and give it to the Provider as `toastManager`.

```tsx
import "@ordreth/hollow/toast/toast.css";
import { CloseIcon } from "@ordreth/hollow/toast/icons";
```

## Field

A label, a control and what is wrong with it. The core, with no styles:

```tsx
"use client";

import { Field, Form } from "@ordreth/hollow/field";

export function Subscribe() {
  return (
    <Form onFormSubmit={(values) => console.log(values.email)}>
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Field.Input type="email" required />
        <Field.Description>One letter a month.</Field.Description>
        <Field.Error />
      </Field.Root>
      <button type="submit">Subscribe</button>
    </Form>
  );
}
```

- `Field.Textarea` is the same control on more lines. `render` replaces the element of either.
- `Select` and `Combobox` go inside a `Field.Root`, which names, describes, checks and sends them. Name a `Select`
  with `<Field.Label nativeLabel={false} render={<div />}>`.
- `Field.Error` with `match` shows for that kind of problem. Without it, it shows what `validate`, the browser or the
  `errors` of `Form` say.
- `Fieldset.Root` and `Fieldset.Legend` group fields, and `disabled` on the Root disables them all.

```ts
import "@ordreth/hollow/field/field.css";
```

## Button

One press, one action. The core, with no styles:

```tsx
import { Button } from "@ordreth/hollow/button";

export function Save() {
  return <Button onClick={() => console.log("saved")}>Save</Button>;
}
```

It is `type="button"` until you say `type="submit"`. Looks are attributes you write and the stylesheet reads:
`data-variant` (`primary`, `quiet`, `danger`) and `data-size` (`small`, `large`).

- `leading` and `icon` are signs before and after the label. A button with only a sign needs an `aria-label`.
- While it works, give it `disabled`, `focusableWhenDisabled` and `aria-busy`, so the keyboard stays on it.
- Hand it to the `render` of a trigger or a Close: `<Dialog.Trigger render={<Button />}>`.
- A link stays a link: for the look alone write `<a href="/docs" data-button="">`. `render` with
  `nativeButton={false}` is for other elements that act as a button.

```tsx
import "@ordreth/hollow/button/button.css";
import { SpinnerIcon } from "@ordreth/hollow/button/icons";
```

## Popover

A small window beside what opened it. The core, with no styles:

```tsx
import { Popover } from "@ordreth/hollow/popover";

export function Tides() {
  return (
    <Popover.Root>
      <Popover.Trigger>Tide times</Popover.Trigger>
      <Popover.Content>
        <Popover.Title>Today at the harbour</Popover.Title>
        <Popover.Description>High water at 04:12.</Popover.Description>
        <Popover.Close>Done</Popover.Close>
      </Popover.Content>
    </Popover.Root>
  );
}
```

- `Popover.Title` names it; without one, give `Content` an `aria-label`.
- `openOnHover` on `Trigger` also opens it for a resting pointer.
- `modal` on `Root` holds the focus (put a `Popover.Close` inside), and `backdrop={{}}` on `Content` dims the page.
- `Popover.Arrow` goes inside `Content`. A popup with an arrow does not scroll as a whole: scroll a box inside it.
- A popup that scrolls and holds nothing to focus takes `tabIndex={0}`.
- To share one popover between triggers, join them with `Popover.createHandle()`; `Popover.Viewport` animates the
  change.

```tsx
import "@ordreth/hollow/popover/popover.css";
import { CloseIcon } from "@ordreth/hollow/popover/icons";
import { springPopup } from "@ordreth/hollow/popover/motion";
```

## Slider

A number, or a range, along a track. The core, with no styles:

```tsx
"use client";

import { Slider } from "@ordreth/hollow/slider";

export function Volume() {
  return (
    <Slider.Root defaultValue={40}>
      <Slider.Label>Volume</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
```

- A list as `value` or `defaultValue` makes a range: one `Slider.Thumb` each, with its `index` and its own
  `aria-label`.
- `orientation="vertical"` stands it up. Right to left needs Base UI's `DirectionProvider` as well as `dir="rtl"`.
- Put it in a `Field.Root` to have it checked, sent by name and disabled by a `Fieldset`.

```ts
import "@ordreth/hollow/slider/slider.css";
```

## Checkbox

Yes or no, alone or in a list. Put the box inside its label:

```tsx
"use client";

import { Checkbox } from "@ordreth/hollow/checkbox";
import "@ordreth/hollow/checkbox/checkbox.css";
import { Field } from "@ordreth/hollow/field";

export function Terms() {
  return (
    <Field.Root name="terms">
      <Field.Label>
        <Checkbox.Root required />
        Accept the terms
      </Field.Label>
      <Field.Error />
    </Field.Root>
  );
}
```

- `checkbox.css` draws the box, the tick and the dash of `indeterminate`. `indicator` takes a sign of your own, such
  as `CheckIcon` from `@ordreth/hollow/checkbox/icons`.
- `Checkbox.Group` holds the `value` of each ticked box as one list. In a `Field.Root` it is checked and sent as one;
  `<Fieldset.Root render={<Checkbox.Group />}>` names it with a legend.
- A box with `parent` ticks the whole group. It needs `allValues` on the group.
- In a disabled `Fieldset`, put each box or group in a `Field.Root`, or it is not told that it is disabled.

## RadioGroup

One choice of a few, all in sight. The core, with no styles:

```tsx
"use client";

import { Field, Fieldset } from "@ordreth/hollow/field";
import { RadioGroup } from "@ordreth/hollow/radio-group";

export function Plan() {
  return (
    <Field.Root name="plan">
      <Fieldset.Root render={<RadioGroup.Root defaultValue="free" />}>
        <Fieldset.Legend>Plan</Fieldset.Legend>
        {["free", "paid"].map((plan) => (
          <Field.Item key={plan}>
            <Field.Label>
              <RadioGroup.Item value={plan} />
              {plan}
            </Field.Label>
          </Field.Item>
        ))}
      </Fieldset.Root>
    </Field.Root>
  );
}
```

- Inside a `Field`, give each choice a `Field.Item`, or they share one name.
- Arrows move and choose, Space chooses. Enter does not send the form.
- Right to left, wrap it in Base UI's `DirectionProvider` so the left and right arrows turn around.
- A disabled `Fieldset` goes around the `Field.Root`, or the group is rendered as it. One in between does not disable
  it.
- The core draws nothing: the stylesheet draws the circle and the dot. `indicator` takes your own mark.

```ts
import "@ordreth/hollow/radio-group/radio-group.css";
```

## Switch

On or off, the moment it is pressed. Put the switch inside its label:

```tsx
"use client";

import { Field } from "@ordreth/hollow/field";
import { Switch } from "@ordreth/hollow/switch";
import "@ordreth/hollow/switch/switch.css";

export function Wifi() {
  return (
    <Field.Root name="wifi">
      <Field.Label>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
        Wi-Fi
      </Field.Label>
    </Field.Root>
  );
}
```

- `Switch.Thumb` is the knob. What you put inside it is a decorative sign, such as `CheckIcon` or `CloseIcon` from
  `@ordreth/hollow/switch/icons`.
- `--switch-width` and `--switch-height` on the root set its size.
- Put its `Field.Description` straight in the `Field.Root`: in a `Field.Item`, Base UI does not link it to a switch.
- In a disabled `Fieldset`, put each switch in a `Field.Root`, or it is not told that it is disabled.

## NumberField

A number to type, step or scrub. The core, with no styles:

```tsx
"use client";

import { NumberField } from "@ordreth/hollow/number-field";

export function Lamps() {
  return (
    <NumberField.Root defaultValue={4} min={0}>
      <NumberField.Group>
        <NumberField.Decrement />
        <NumberField.Input aria-label="Lamps" />
        <NumberField.Increment />
      </NumberField.Group>
    </NumberField.Root>
  );
}
```

- `locale` and `format` write the number and read it back; what is sent is the number. Without `locale` it follows
  the browser, so set it where a server renders the page.
- The buttons are named "Increase" and "Decrease" unless given an `aria-label`. They are not a tab stop: the arrows
  step.
- With `min` set, a form refuses a value between steps: `step="any"` takes cents.
- A number typed past `min` or `max` is brought back. With `allowOutOfRange` it stays, for the form to refuse.
- Put it in a `Field.Root` to have it named, checked, sent by name and disabled by a `Fieldset`.

```ts
import "@ordreth/hollow/number-field/number-field.css";
```

## Tabs

Several panels, one in view. The core, with no styles:

```tsx
"use client";

import { Tabs } from "@ordreth/hollow/tabs";

export function Report() {
  return (
    <Tabs.Root defaultValue="tides">
      <Tabs.List aria-label="Harbour">
        <Tabs.Tab value="tides">Tides</Tabs.Tab>
        <Tabs.Tab value="weather">Weather</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="tides">High water at 04:12.</Tabs.Panel>
      <Tabs.Panel value="weather">Fog until noon.</Tabs.Panel>
    </Tabs.Root>
  );
}
```

- Give `List` an accessible name. Without `value` or `defaultValue` on `Root`, the tab with value `0` is shown.
- Arrows move, Enter or Space chooses; `activateOnFocus` on `List` chooses as they move.
- `orientation="vertical"` on `Root` stands the list beside the panel. Right to left, wrap it in Base UI's
  `DirectionProvider`.
- A hidden panel is removed, unless it has `keepMounted`.
- `Indicator` is optional and goes inside `List`. The stylesheet slides it with CSS; a list of more tabs than fit
  scrolls sideways.

```ts
import "@ordreth/hollow/tabs/tabs.css";
```

## Accordion

A list of headings that open. The core, with no styles:

```tsx
"use client";

import { Accordion } from "@ordreth/hollow/accordion";

export function Questions() {
  return (
    <Accordion.Root>
      <Accordion.Item value="cold">
        <Accordion.Header>
          <Accordion.Trigger>How cold is it?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>Eight degrees.</Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}
```

- One item is open at a time; `multiple` on `Root` lets several be.
- `Header` is an `h3`; give it the level of your page with `render={<h2 />}`.
- `hiddenUntilFound` keeps shut panels in the page, so the browser's find can open them.
- Tab moves between triggers, Enter and Space open and shut. The arrows do nothing.
- Style the room around the content on `[data-part="accordion-body"]`, not on the panel.
- The stylesheet draws a chevron. `icon` takes your own sign, such as `ChevronIcon` from
  `@ordreth/hollow/accordion/icons`.

```ts
import "@ordreth/hollow/accordion/accordion.css";
```

## Collapsible

One part that shows or hides. The core, with no styles:

```tsx
"use client";

import { Collapsible } from "@ordreth/hollow/collapsible";

export function Log() {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger>Older entries</Collapsible.Trigger>
      <Collapsible.Content>Friday: rigged the pitch.</Collapsible.Content>
    </Collapsible.Root>
  );
}
```

- `open` and `onOpenChange` on `Root` keep it in your state.
- `hiddenUntilFound` on `Content` lets the browser's find open it.
- `render` on `Trigger` takes a button you have, such as `<Button />`.
- Style the room around the content on `[data-part="collapsible-body"]`, not on the panel.
- The stylesheet draws a chevron. `icon` takes your own sign, such as `ChevronIcon` from
  `@ordreth/hollow/collapsible/icons`.

```ts
import "@ordreth/hollow/collapsible/collapsible.css";
```

## Toggle

A button that stays pressed:

```tsx
"use client";

import { Toggle } from "@ordreth/hollow/toggle";
import "@ordreth/hollow/toggle/toggle.css";

export function Pin() {
  return <Toggle>Pin</Toggle>;
}
```

- `pressed`, `defaultPressed` and `onPressedChange` are Base UI's.
- Keep the name the same in both states: `aria-pressed` already says which it is. With an icon alone, give it an
  `aria-label`.
- `--toggle-size` sets the least width and height.
- For an on or off sent with a form, use `Switch` or `Checkbox`.

## ToggleGroup

Toggles side by side, one or several pressed:

```tsx
"use client";

import { ToggleGroup } from "@ordreth/hollow/toggle-group";
import "@ordreth/hollow/toggle-group/toggle-group.css";

export function View() {
  return (
    <ToggleGroup.Root aria-label="View" defaultValue={["list"]}>
      <ToggleGroup.Item value="list">List</ToggleGroup.Item>
      <ToggleGroup.Item value="map">Map</ToggleGroup.Item>
    </ToggleGroup.Root>
  );
}
```

- `value` is always a list. `multiple` lets several be pressed; `orientation="vertical"` stacks them.
- Pressing the pressed one releases it. To keep one pressed, control `value` and ignore an empty list.
- The group is one Tab stop, and the arrows move without pressing.
- It is not a form field. For a choice sent with a form, use `RadioGroup`.
- In a disabled `Fieldset`, set `disabled` on the group too, or its items are not told.

## Autocomplete

A text field with suggestions. What is typed is the value, listed or not; to pick only from a list, use `Combobox`.

```tsx
"use client";

import { Autocomplete } from "@ordreth/hollow/autocomplete";

const tags = ["bug", "design", "question"];

export function Tag() {
  return (
    <Autocomplete.Root items={tags}>
      <Autocomplete.Input aria-label="Tag" />
      <Autocomplete.Content>
        <Autocomplete.List>
          {(tag: string) => (
            <Autocomplete.Item key={tag} value={tag}>
              {tag}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
  );
}
```

`autocomplete/autocomplete.css`, `autocomplete/icons` and `autocomplete/motion` are each there if you want them. In a
`<form>`, give it a submit button: without one, Enter does not send it.

## AlertDialog

A question that waits for an answer: always modal, and a press beside it does not close it. The core, with no styles:

```tsx
"use client";

import { AlertDialog } from "@ordreth/hollow/alert-dialog";

export function Remove({ onDelete }: { onDelete: () => void }) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>Delete project</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Title>Delete this project?</AlertDialog.Title>
        <AlertDialog.Description>This cannot be undone.</AlertDialog.Description>
        <AlertDialog.Close>Keep it</AlertDialog.Close>
        <AlertDialog.Close onClick={onDelete}>Delete</AlertDialog.Close>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}
```

- Every `AlertDialog.Close` is an answer and closes. The first one gets the focus, so put the harmless one first.
- `Escape` closes it too. To refuse, call `details.cancel()` in `onOpenChange`.
- `AlertDialog.Title` names it. Without one, give `AlertDialog.Content` an `aria-label`.

```ts
import "@ordreth/hollow/alert-dialog/alert-dialog.css";
import { CloseIcon } from "@ordreth/hollow/alert-dialog/icons";
import { springPopup } from "@ordreth/hollow/alert-dialog/motion";
```

## Drawer

A panel that slides in from an edge and can be swiped away. The core, with no styles:

```tsx
"use client";

import { Drawer } from "@ordreth/hollow/drawer";

export function Filters() {
  return (
    <Drawer.Root>
      <Drawer.Trigger>Filters</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Filter the list</Drawer.Title>
        <Drawer.Body>Only what is open today.</Drawer.Body>
        <Drawer.Close>Done</Drawer.Close>
      </Drawer.Content>
    </Drawer.Root>
  );
}
```

- `swipeDirection` on the Root (`down` by default, `up`, `left`, `right`) says which way puts it away; the stylesheet
  puts it on that edge.
- `Drawer.Body` is what scrolls. If nothing in it takes the focus, give it a `tabIndex` and a name.
- `snapPoints` are the heights it can rest at; give the popup `height: 100%`, and a button that does what a drag does.
- `Drawer.SwipeArea` opens it by a swipe. No keyboard reaches it, so keep a Trigger.
- `Drawer.Close` takes an `icon`; with nothing else in it, give it an `aria-label`.

```ts
import "@ordreth/hollow/drawer/drawer.css";
import { CloseIcon } from "@ordreth/hollow/drawer/icons";
```

## ContextMenu

Actions for the thing under the pointer: a right click, a long press, or Shift+F10 and the menu key on what has the
focus (a Mac has neither key, so offer the same actions somewhere in sight). The core, with no styles:

```tsx
"use client";

import { ContextMenu } from "@ordreth/hollow/context-menu";

export function File({ onRename }: { onRename: () => void }) {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger role="group" aria-label="report.pdf">report.pdf</ContextMenu.Trigger>
      <ContextMenu.Content aria-label="report.pdf actions">
        <ContextMenu.Item onClick={onRename}>Rename</ContextMenu.Item>
        <ContextMenu.LinkItem href="/help">Help</ContextMenu.LinkItem>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}
```

- `Trigger` is a `div` that takes the focus, so the keyboard can ask for its menu. Pass `tabIndex={-1}` when something
  inside already does.
- Name the menu with `aria-label` on `Content`: there is no button to name it after.
- It is a shortcut. Offer the same actions somewhere in sight too.
- A `disabled` Root leaves the browser's own menu.

```ts
import "@ordreth/hollow/context-menu/context-menu.css";
import { CheckIcon, SubmenuIcon } from "@ordreth/hollow/context-menu/icons";
import { springPopup } from "@ordreth/hollow/context-menu/motion";
```

## PreviewCard

A look at where a link leads, for a pointer that rests on it or a keyboard that stops at it. The core, with no styles:

```tsx
import { PreviewCard } from "@ordreth/hollow/preview-card";

export function Log() {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger href="/log">The harbour log</PreviewCard.Trigger>
      <PreviewCard.Content>Arrivals and departures, newest first.</PreviewCard.Content>
    </PreviewCard.Root>
  );
}
```

- The card is extra. A tap follows the link without opening it, a screen reader is not told of it, and Tab does not go
  into it. Put nothing there that the linked page does not have.
- `delay` (600 ms) and `closeDelay` (300 ms) go on `Trigger`.
- `PreviewCard.Arrow` goes inside `Content`. A card with an arrow does not scroll as a whole.
- To share one card between links, join them with `PreviewCard.createHandle()`; `PreviewCard.Viewport` animates the
  change.

```tsx
import "@ordreth/hollow/preview-card/preview-card.css";
import { springPopup } from "@ordreth/hollow/preview-card/motion"; // <PreviewCard.Content render={springPopup}>
```

## PasswordField

A password, hidden until asked for. The engine is Base UI's Password Field, which is still a preview there
(`PasswordFieldPreview`), so it may change. The core, with no styles:

```tsx
"use client";

import { PasswordField } from "@ordreth/hollow/password-field";

export function Password() {
  return (
    <PasswordField.Root>
      <PasswordField.Group>
        <PasswordField.Input aria-label="Password" name="password" />
        <PasswordField.Toggle aria-label="Show password">Show</PasswordField.Toggle>
      </PasswordField.Group>
    </PasswordField.Root>
  );
}
```

- `autoComplete` is `current-password` unless said; give `new-password` where one is chosen. While the password shows,
  it is `off`.
- The toggle has no name of its own: give it an `aria-label`, and keep it the same. The pressed state says the rest.
- Sending the form hides the password, and resetting it restores how it started. Paste is never blocked.
- Leave the value uncontrolled: React writes a controlled one into the `value` attribute.
- Put it in a `Field.Root` to have it named, checked, sent by name and disabled by a `Fieldset`.

```ts
import "@ordreth/hollow/password-field/password-field.css";
```

## OTPField

A code of one box per character. The core, with no styles:

```tsx
"use client";

import { OTPField } from "@ordreth/hollow/otp-field";

export function Code() {
  return (
    <>
      <label htmlFor="code">Verification code</label>
      <OTPField.Root id="code" length={6}>
        <OTPField.Input />
        {[2, 3, 4, 5, 6].map((place) => (
          <OTPField.Input key={place} aria-label={`Character ${place} of 6`} />
        ))}
      </OTPField.Root>
    </>
  );
}
```

- The first box is named by the label (`<label htmlFor>` the Root's `id`, or `Field.Label`) and ignores `aria-label`.
  Give each of the others one.
- A pasted or autofilled code is spread over the boxes. The first has `autocomplete="one-time-code"`.
- Digits only unless `validationType` says otherwise; `normalizeValue` rewrites the code, to capitals for one.
- `autoSubmit` sends the form once every box is filled; `mask` hides the characters.
- Put it in a `Field.Root` to have it checked, sent by name and disabled by a `Fieldset`.
- `OTPField.Separator` parts groups of boxes.

```ts
import "@ordreth/hollow/otp-field/otp-field.css";
```

## Progress

How far a task has got. The core, with no styles:

```tsx
"use client";

import { Progress } from "@ordreth/hollow/progress";

export function Upload({ done }: { done: number | null }) {
  return (
    <Progress.Root value={done}>
      <Progress.Label>Upload</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
```

- `value={null}` means it is not known how far. The words said then are English ("indeterminate progress");
  `getAriaValueText` replaces them.
- `min`, `max`, `format`, `locale` and `getAriaValueText` are Base UI's. With no `Label`, give the root an
  `aria-label`.
- A bar that fills does not announce that it is done: say so in a status region.

```ts
import "@ordreth/hollow/progress/progress.css";
```

## Meter

An amount within a known range, such as a disk or a battery. For a task on its way, use `Progress`.

```tsx
"use client";

import { Meter } from "@ordreth/hollow/meter";

export function Storage() {
  return (
    <Meter.Root value={64}>
      <Meter.Label>Storage used</Meter.Label>
      <Meter.Value />
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>
  );
}
```

- `min`, `max`, `format`, `locale` and `getAriaValueText` are Base UI's. With no `Label`, give the root an
  `aria-label`.
- If a level matters, say it in words as well as color.

```ts
import "@ordreth/hollow/meter/meter.css";
```

## Avatar

A picture of someone, with a stand-in until it loads or when it fails. The core, with no styles:

```tsx
"use client";

import { Avatar } from "@ordreth/hollow/avatar";

export function Face({ src }: { src: string }) {
  return (
    <Avatar.Root>
      <Avatar.Image src={src} alt="Mira Stone" />
      <Avatar.Fallback aria-label="Mira Stone">MS</Avatar.Fallback>
    </Avatar.Root>
  );
}
```

- The library asks for nothing itself: the picture is the app's `src`, under the app's `img-src` policy.
- Give the image and the fallback the same name. Beside a written name, use `alt=""` on the image and `aria-hidden`
  on the root.
- `delay` on the fallback avoids a flash of initials before a quick picture.
- `--avatar-size` sets the circle and its letters.

```ts
import "@ordreth/hollow/avatar/avatar.css";
```

## Separator

A line between two groups, read as a division. The core, with no styles:

```tsx
import { Separator } from "@ordreth/hollow/separator";

export function Rule() {
  return <Separator />;
}
```

- `orientation="vertical"` stands it up; in a row it takes the row's height.
- It is a border: style, width and color are the app's.
- For a line that is only decoration, add `aria-hidden`.
- Inside a menu, use the menu's own separator.

```ts
import "@ordreth/hollow/separator/separator.css";
```

## NavigationMenu

Site links with panels that open, all shown in one popup. The core, with no styles:

```tsx
"use client";

import { NavigationMenu } from "@ordreth/hollow/navigation-menu";

export function SiteNav() {
  return (
    <NavigationMenu.Root aria-label="Site">
      <NavigationMenu.List>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>Guides</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="/sowing">When to sow</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="/visit">Visit</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Popup />
    </NavigationMenu.Root>
  );
}
```

- `Popup` goes in `Root`, after `List`. It takes `side`, `align` and `sideOffset`; `NavigationMenu.Arrow` goes
  inside it.
- `Link` takes `active` for the current page, `closeOnClick`, and `render` for a router's link.
- A closed panel is not in the page. `keepMounted` on `Content` puts its links in the server's HTML.
- A `Root` inside a `Content` is a submenu, with its own `Popup`.

```tsx
import "@ordreth/hollow/navigation-menu/navigation-menu.css";
import { ChevronIcon } from "@ordreth/hollow/navigation-menu/icons"; // needs lucide-react
import { springPopup } from "@ordreth/hollow/navigation-menu/motion"; // needs motion
```

## ScrollArea

The browser's own scrolling, with scrollbars you can style. The core, with no styles:

```tsx
"use client";

import { ScrollArea } from "@ordreth/hollow/scroll-area";
import type { ReactNode } from "react";

export function Log({ children }: { children: ReactNode }) {
  return (
    <ScrollArea.Root style={{ height: 240 }}>
      <ScrollArea.Viewport role="region" aria-label="Log" style={{ height: "100%" }}>
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
```

- With the stylesheet, a `height` or `max-height` on `Root` is enough.
- The viewport is a Tab stop only while something overflows. Give it `role="region"` and a name.
- Add `<ScrollArea.Scrollbar orientation="horizontal">` and `ScrollArea.Corner` to scroll both ways.
- Under a strict Content Security Policy, see below. The stylesheet hides the native scrollbars either way.

```ts
import "@ordreth/hollow/scroll-area/scroll-area.css";
```

## Toolbar

Controls in a row with one Tab stop; the arrows move between them. The core, with no styles:

```tsx
"use client";

import { Toolbar } from "@ordreth/hollow/toolbar";

export function TextTools({ onCut }: { onCut: () => void }) {
  return (
    <Toolbar.Root aria-label="Text">
      <Toolbar.Button onClick={onCut}>Cut</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Input aria-label="Find" />
      <Toolbar.Link href="/help">Help</Toolbar.Link>
    </Toolbar.Root>
  );
}
```

- `Toolbar.Button render={…}` can be our `Button` or `Toggle`, or a menu, popover, dialog or select trigger. A
  tooltip goes the other way: `<Tooltip.Trigger render={<Toolbar.Button />}>`.
- A `ToggleGroup` put inside joins the bar.
- For a number field use `<NumberField.Input render={<Toolbar.Input />} />` and leave its step buttons as they are.
- Set `disabled` on `Toolbar.Button`, not on what it renders.

```ts
import "@ordreth/hollow/toolbar/toolbar.css";
```

## Menubar

Menus side by side, as in a desktop app. One Tab stop; once a menu is open, the arrows or the pointer move to the next.
The core, with no styles:

```tsx
"use client";

import { Menubar } from "@ordreth/hollow/menubar";

export function AppMenu({ onSave }: { onSave: () => void }) {
  return (
    <Menubar.Root aria-label="App">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item onClick={onSave}>Save</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
```

- Items, checkbox and radio items, groups and submenus are as in `DropdownMenu`.
- `orientation="vertical"` stacks the words and opens each menu beside its own.

```ts
import "@ordreth/hollow/menubar/menubar.css";
import { CheckIcon, SubmenuIcon } from "@ordreth/hollow/menubar/icons"; // needs lucide-react
import { springPopup } from "@ordreth/hollow/menubar/motion"; // needs motion
```

## Table

A native table in parts. Which rows there are, and in what order, is up to your app, with TanStack Table or without.
The core, with no styles:

```tsx
import { Table } from "@ordreth/hollow/table";

<Table.Scroller aria-labelledby="ropes">
  <Table.Root>
    <Table.Caption id="ropes">Ropes</Table.Caption>
    <Table.Head>
      <Table.Row>
        <Table.ColumnHeader aria-sort="ascending">
          <Table.SortButton onClick={sort}>Name</Table.SortButton>
        </Table.ColumnHeader>
      </Table.Row>
    </Table.Head>
    <Table.Body>
      <Table.Row>
        <Table.RowHeader>Static</Table.RowHeader>
      </Table.Row>
    </Table.Body>
  </Table.Root>
</Table.Scroller>
```

- `Scroller` is for a table that may not fit. Name it. With a `max-height` and the stylesheet, the head stays on top.
- Put `aria-sort` on the sorted column only. `Row selected` paints a row; a checkbox in it says it is selected.
- With no rows, render one `Row` holding `<Table.Empty colSpan={…}>`. Put `data-numeric` on a column of numbers.

```ts
import "@ordreth/hollow/table/table.css";
import { SortIcon } from "@ordreth/hollow/table/icons"; // needs lucide-react
```

## Pagination

A named `nav` with a list of pages. Which page is current is up to your router, server or table. The core, with no
styles:

```tsx
import { Pagination, pageRange } from "@ordreth/hollow/pagination";

export function Pages({ page, count }: { page: number; count: number }) {
  return (
    <Pagination.Root>
      <Pagination.List>
        {pageRange(page, count).map((item) => (
          <Pagination.Item key={item}>
            {typeof item === "number" ? (
              <Pagination.Link href={`?page=${item}`} current={item === page} aria-label={`Page ${item}`}>
                {item}
              </Pagination.Link>
            ) : (
              <Pagination.Ellipsis />
            )}
          </Pagination.Item>
        ))}
      </Pagination.List>
    </Pagination.Root>
  );
}
```

- For a router, pass its link to `render`. For a page held in state, use `Pagination.Button`.
- Previous and next are a `Link` or `Button` with `disabled` at the ends; a sign alone needs an `aria-label`. A
  disabled router link is swapped for a plain one and loses focus.
- `pageRange(page, count, siblings)` is a plain function, for the server too.
- The stylesheet mirrors the chevrons under `dir="rtl"`.

```ts
import "@ordreth/hollow/pagination/pagination.css";
import { NextIcon, PreviousIcon } from "@ordreth/hollow/pagination/icons"; // needs lucide-react
```

## Calendar

A month of days, on [`@daypicker/react`](https://daypicker.dev), an optional peer: `npm install @daypicker/react`.

```tsx
import { Calendar } from "@ordreth/hollow/calendar";

<Calendar mode="single" />;
```

- The props are react-day-picker's own (`mode`, `selected`, `disabled`, `locale`, `timeZone`, `captionLayout`…).
- Server and client may disagree on today: pass `today` and `timeZone`, or render it on the client.
- Right to left takes `dir="rtl"` or Base UI's `DirectionProvider`.

```tsx
import "@ordreth/hollow/calendar/calendar.css"; // `animate` needs it
import { NextIcon, PreviousIcon } from "@ordreth/hollow/calendar/icons"; // needs lucide-react

<Calendar mode="single" previousIcon={<PreviousIcon />} nextIcon={<NextIcon />} />;
```

## DatePicker

A button that opens a `Calendar` in a `Popover`. It needs `@daypicker/react` too.

```tsx
import { DatePicker } from "@ordreth/hollow/date-picker";

<DatePicker.Root name="sailing">
  <DatePicker.Trigger aria-label="Sailing day">
    <DatePicker.Value />
  </DatePicker.Trigger>
  <DatePicker.Content>
    <DatePicker.Calendar />
  </DatePicker.Content>
</DatePicker.Root>;
```

- `value`, `defaultValue` and `onValueChange` take a `Date` or `null`; a form gets `YYYY-MM-DD`.
- Inside `Field.Root` the button is the field's control, and pressing the label opens the calendar.
- There is no text field to type a date into, and no range picker: use `Calendar mode="range"` in a `Popover`.

```ts
import "@ordreth/hollow/date-picker/date-picker.css"; // brings the popover's and calendar's
```
