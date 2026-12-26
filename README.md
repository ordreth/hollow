# Hollow UI

Accessible React components with an empty core and opt-in layers. Behaviour comes from
[Base UI](https://base-ui.com); styles are plain CSS over `data-*` attributes; motion and icons are attached only
where you want them.

[Gallery](https://ordreth.com/hollow): every component running, with the code that runs it.

**Not published to npm yet.** The API may change until the first release. Requires React 19 or newer.

## Use it

Copy the source. Each component's page in the [gallery](https://ordreth.com/hollow) has a **Source** section with the
files to take, every file they import included, and the command for the packages they need:

1. put the files in `src/hollow/`, keeping the folders;
2. install what they import (`@base-ui/react`, and `motion` or `lucide-react` if you take those layers);
3. import from the folder: `import { Select } from "./hollow/select";`.

Keep the `LICENSE` file with them. A copy does not update itself: take the files again to get a fix. The examples below
use the package name; with copied files, read `@ordreth/hollow/` as the path to your folder.

## Three layers

The core is behaviour and accessibility, with no styles:

```tsx
import { Select } from "@ordreth/hollow/select";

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
</Select.Root>;
```

The surface is one import:

```ts
import "@ordreth/hollow/select/select.css";
```

An enhancer goes into a slot or into `render`. `motion` and `lucide-react` are optional peers: install one only if
you use its layer.

```tsx
import { ChevronIcon } from "@ordreth/hollow/select/icons";
import { springPopup } from "@ordreth/hollow/select/motion";

<Select.Trigger icon={<ChevronIcon />}>
  <Select.Value />
</Select.Trigger>;
<Select.Content render={springPopup}>{items}</Select.Content>;
```

## Components

Fields, fieldsets and forms are all under `Field`.

| | |
|---|---|
| Forms | [Autocomplete](docs/components.md#autocomplete), [Button](docs/components.md#button), [Calendar](docs/components.md#calendar), [Checkbox](docs/components.md#checkbox), [Combobox](docs/components.md#combobox), [DatePicker](docs/components.md#datepicker), [Field](docs/components.md#field), [NumberField](docs/components.md#numberfield), [OTPField](docs/components.md#otpfield), [PasswordField](docs/components.md#passwordfield), [RadioGroup](docs/components.md#radiogroup), [Select](docs/components.md#select), [Slider](docs/components.md#slider), [Switch](docs/components.md#switch), [Toggle](docs/components.md#toggle), [ToggleGroup](docs/components.md#togglegroup) |
| Overlays | [AlertDialog](docs/components.md#alertdialog), [ContextMenu](docs/components.md#contextmenu), [Dialog](docs/components.md#dialog), [Drawer](docs/components.md#drawer), [DropdownMenu](docs/components.md#dropdownmenu), [Popover](docs/components.md#popover), [PreviewCard](docs/components.md#previewcard), [Toast](docs/components.md#toast), [Tooltip](docs/components.md#tooltip) |
| Navigation | [Menubar](docs/components.md#menubar), [NavigationMenu](docs/components.md#navigationmenu), [Pagination](docs/components.md#pagination), [Tabs](docs/components.md#tabs), [Toolbar](docs/components.md#toolbar) |
| Display | [Accordion](docs/components.md#accordion), [Avatar](docs/components.md#avatar), [Collapsible](docs/components.md#collapsible), [Meter](docs/components.md#meter), [Progress](docs/components.md#progress), [ScrollArea](docs/components.md#scrollarea), [Separator](docs/components.md#separator), [Table](docs/components.md#table) |

## Styling

- Restyle through the `--ui-*` variables, set in a `:root` rule outside any layer (or in `components` or
  `utilities`).
- The colours are light unless you set `color-scheme: light dark` there to follow the system.
- The stylesheets sit in `@layer components`, so your own classes win. With Tailwind, import them from your CSS after
  Tailwind; imported first, its reset wins over them:

```css
@import "tailwindcss";
@import "@ordreth/hollow/select/select.css";
```

## Content Security Policy

Base UI adds a `<style>` element, which `default-src 'self'` refuses. Give it your nonce, or turn it off:

```tsx
import { CSPProvider } from "@base-ui/react/csp-provider";

<CSPProvider nonce={nonce}>{app}</CSPProvider>; // or <CSPProvider disableStyleElements>
```

## Development

```sh
nix develop               # the tools
pnpm install
pnpm run dev              # the gallery, at http://localhost:5173/__ui.html
pnpm run build:web        # the gallery as a site, in dist-web/
scripts/check.sh --fast   # format, lint, types, unit tests
scripts/check.sh          # everything, in real browsers too
```

How a component is added is in [CONTRIBUTING.md](CONTRIBUTING.md), the rules every one follows in
[ARCHITECTURE.md](ARCHITECTURE.md). We do not accept contributions at this time.

## Help and legal

[Support](SUPPORT.md), [security](SECURITY.md), [terms of use](TERMS.md) and [privacy](PRIVACY.md). To reach us:
**contact@ordreth.com**.

## License

MIT, see [LICENSE](LICENSE). Made by [Ordreth](https://ordreth.com), an independent software studio.
