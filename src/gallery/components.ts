import type { ComponentDoc } from "./doc";
import type { ShapeName } from "./scene/shapes";

// A component is built once src/gallery/<slug>/doc.tsx exists and exports `doc`.
const docs = import.meta.glob<{ doc: ComponentDoc }>("./*/doc.tsx", { eager: true });
/** How home, the header and search sort the collection. A group with nothing in it is left out. */
const groups = ["Forms", "Overlays", "Navigation", "Display"] as const;
type Entry = { slug: string; name: string; line: string; shape: ShapeName; group: (typeof groups)[number] };
const collection: Entry[] = [
  { slug: "select", name: "Select", line: "Pick a value from a list.", shape: "select", group: "Forms" },
  { slug: "combobox", name: "Combobox", line: "Type to narrow a list, then pick.", shape: "combobox", group: "Forms" },
  {
    slug: "dialog",
    name: "Dialog",
    line: "A window over the page, until it is answered.",
    shape: "dialog",
    group: "Overlays",
  },
  { slug: "tooltip", name: "Tooltip", line: "A few words about a control.", shape: "tooltip", group: "Overlays" },
  { slug: "dropdown-menu", name: "DropdownMenu", line: "Actions behind one button.", shape: "menu", group: "Overlays" },
  { slug: "toast", name: "Toast", line: "News that arrives and leaves.", shape: "toast", group: "Overlays" },
  {
    slug: "field",
    name: "Field",
    line: "A label, a control and what is wrong with it.",
    shape: "field",
    group: "Forms",
  },
  { slug: "button", name: "Button", line: "One press, one action.", shape: "button", group: "Forms" },
  {
    slug: "popover",
    name: "Popover",
    line: "A small window beside what opened it.",
    shape: "popover",
    group: "Overlays",
  },
  { slug: "slider", name: "Slider", line: "A number, or a range, along a track.", shape: "slider", group: "Forms" },
  { slug: "checkbox", name: "Checkbox", line: "Yes or no, alone or in a list.", shape: "checkbox", group: "Forms" },
  {
    slug: "radio-group",
    name: "RadioGroup",
    line: "One choice of a few, all in sight.",
    shape: "radio",
    group: "Forms",
  },
  { slug: "switch", name: "Switch", line: "On or off, the moment it is pressed.", shape: "switch", group: "Forms" },
  {
    slug: "number-field",
    name: "NumberField",
    line: "A number to type, step or scrub.",
    shape: "number",
    group: "Forms",
  },
  { slug: "tabs", name: "Tabs", line: "Several panels, one in view.", shape: "tabs", group: "Navigation" },
  { slug: "accordion", name: "Accordion", line: "A list of headings that open.", shape: "accordion", group: "Display" },
  {
    slug: "collapsible",
    name: "Collapsible",
    line: "One part that shows or hides.",
    shape: "collapsible",
    group: "Display",
  },
  {
    slug: "alert-dialog",
    name: "AlertDialog",
    line: "A question that waits for an answer.",
    shape: "alert",
    group: "Overlays",
  },
  { slug: "drawer", name: "Drawer", line: "A panel that slides in from an edge.", shape: "drawer", group: "Overlays" },
  {
    slug: "autocomplete",
    name: "Autocomplete",
    line: "Free text, with suggestions.",
    shape: "autocomplete",
    group: "Forms",
  },
  { slug: "toggle", name: "Toggle", line: "A button that stays pressed.", shape: "toggle", group: "Forms" },
  {
    slug: "toggle-group",
    name: "ToggleGroup",
    line: "Toggles side by side, one or several.",
    shape: "toggleGroup",
    group: "Forms",
  },
  {
    slug: "context-menu",
    name: "ContextMenu",
    line: "Actions where the pointer is.",
    shape: "contextMenu",
    group: "Overlays",
  },
  {
    slug: "preview-card",
    name: "PreviewCard",
    line: "A look at a link before following it.",
    shape: "preview",
    group: "Overlays",
  },
  {
    slug: "password-field",
    name: "PasswordField",
    line: "A secret, hidden until asked for.",
    shape: "password",
    group: "Forms",
  },
  { slug: "otp-field", name: "OTPField", line: "A code, one box per character.", shape: "otp", group: "Forms" },
  { slug: "progress", name: "Progress", line: "How far a task has got.", shape: "progress", group: "Display" },
  { slug: "meter", name: "Meter", line: "An amount within a known range.", shape: "meter", group: "Display" },
  { slug: "avatar", name: "Avatar", line: "A face, or what stands in for one.", shape: "avatar", group: "Display" },
  { slug: "separator", name: "Separator", line: "A line between two groups.", shape: "separator", group: "Display" },
  { slug: "toolbar", name: "Toolbar", line: "Controls in a row, one Tab stop.", shape: "toolbar", group: "Navigation" },
  {
    slug: "menubar",
    name: "Menubar",
    line: "Menus side by side, as in a desktop app.",
    shape: "menubar",
    group: "Navigation",
  },
  {
    slug: "navigation-menu",
    name: "NavigationMenu",
    line: "Site links, with panels that open.",
    shape: "navigationMenu",
    group: "Navigation",
  },
  {
    slug: "scroll-area",
    name: "ScrollArea",
    line: "A scrolling box with scrollbars of its own.",
    shape: "scrollArea",
    group: "Display",
  },
  { slug: "table", name: "Table", line: "Rows and columns, under named headings.", shape: "table", group: "Display" },
  {
    slug: "pagination",
    name: "Pagination",
    line: "A long list, one page at a time.",
    shape: "pagination",
    group: "Navigation",
  },
  { slug: "calendar", name: "Calendar", line: "A month of days to pick from.", shape: "calendar", group: "Forms" },
  {
    slug: "date-picker",
    name: "DatePicker",
    line: "A date, from a calendar that opens.",
    shape: "datePicker",
    group: "Forms",
  },
];

/** The collection, in the order of ARCHITECTURE.md "Scope". One with a `doc` is built and has a page. */
export const components: (Entry & { doc?: ComponentDoc })[] = collection.map((entry) => {
  const doc = docs[`./${entry.slug}/doc.tsx`]?.doc;
  return doc ? { ...entry, doc } : entry;
});

export const grouped = groups
  .map((group) => {
    const members = components.filter((entry) => entry.group === group);
    return [group, members.sort((a, b) => a.name.localeCompare(b.name, "en"))] as const;
  })
  .filter(([, entries]) => entries.length > 0);
