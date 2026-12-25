# Changelog

## Unreleased

- The default accent (`--ui-accent`) is a cobalt blue, in place of indigo.
- `Select`: core, base styles, `motion` and `icons` layers.
- `Combobox`: core, base styles, `motion` and `icons` layers, with single and multiple selection, groups, and an
  input in the page or inside the popup.
- `Dialog`: core, base styles, `motion` and `icons` layers, with a `--ui-backdrop` token.
- `Tooltip`: core, base styles and `motion` layer, with an arrow and one tooltip shared by several triggers.
- `DropdownMenu`: core, base styles, `motion` and `icons` layers, with link, checkbox and radio items, groups,
  submenus and one menu shared by several triggers.
- `Toast`: core, base styles and `icons` layer, with stacking, swipe to dismiss and a manager for code outside
  React.
- `Field`, `Fieldset` and `Form`: core and base styles, with `Field.Input` and `Field.Textarea`. `Select` and
  `Combobox` work inside a field.
- `Button`: core, base styles and `icons` layer, with looks and sizes as `data-*` attributes and a spinner for
  pending work. It can be the trigger or Close of the other components.
- `Popover`: core, base styles, `motion` and `icons` layers, with an arrow, an optional backdrop and one popover
  shared by several triggers.
- `Slider`: core and base styles, with one thumb or a range, horizontal or vertical. It works inside a field.
- `Checkbox` and `Checkbox.Group`: core, base styles and `icons` layer, with the mixed state and a parent box for a
  group. Both work inside `Field`, `Fieldset` and `Form`.
- `RadioGroup`: core, base styles and `icons` layer, with a slot for your own mark. It works inside `Field`,
  `Fieldset` and `Form`.
- `Switch`: core, base styles and `icons` layer, with a sign of your own on the knob. It works inside `Field`,
  `Fieldset` and `Form`.
- `NumberField`: core, base styles and `icons` layer, with step buttons, a scrub area and locale and currency formats.
  It works inside `Field` and `Form`.
- `Tabs`: core and base styles, horizontal or vertical, with an indicator that CSS moves and a list that scrolls when
  the tabs do not fit.
- `Accordion`: core, base styles and `icons` layer, with one or many items open, a height transition and
  find-in-page.
- `Collapsible`: core, base styles and `icons` layer, with a height transition and find-in-page.
- `Toggle` and `ToggleGroup`: core and base styles; a group has one or several pressed, horizontal or vertical, with arrow
  keys.
- `Autocomplete`: core, base styles, `motion` and `icons` layers. Free text with suggestions, grouped or from a server,
  completed in place with `mode="both"`.
- `AlertDialog`: core, base styles, `motion` and `icons` layers. Always modal, a press beside it is not an answer, and
  it shares its parts with `Dialog`.
- `Drawer`: core, base styles and `icons` layer, on any edge, with swipe to close and to open, snap points, stacked
  drawers and a page that steps back.
- `ContextMenu`: core, base styles, `motion` and `icons` layers, opened by right click, long press or the menu key,
  with the same items, groups and submenus as `DropdownMenu`.
- `PreviewCard`: core, base styles and `motion` layer, with an arrow and one card shared by several links.
- `PasswordField`: core, base styles and `icons` layer, with a toggle that shows the password and hides it again when
  the form is sent. Built on Base UI's preview of it.
- `OTPField`: core and base styles, one box per character, with paste, one-time-code autofill, letters or digits,
  masking and a separator. It works inside `Field` and `Form`, where a failed check marks every box invalid.
- `Progress`: core and base styles, with a moving indicator while the value is unknown and a still, striped one with
  reduced motion.
- `Meter`: core and base styles, for an amount within a known range.
- `Avatar`: core and base styles, with a fallback while the picture loads or when it fails, read as a picture when
  named.
- `Separator`: core and base styles, horizontal or vertical.
- `NavigationMenu`: core, base styles, `motion` and `icons` layers, with one popup for all panels, vertical lists and
  submenus.
- `ScrollArea`: core and base styles, with vertical and horizontal scrollbars over native scrolling, also under a
  strict CSP.
- `Toolbar`: core and base styles, with buttons, links, a text field, groups and separators behind one Tab stop,
  horizontal or vertical. Our other controls and triggers can be its buttons.
- `Menubar`: core, base styles, `motion` and `icons` layers, with the menu parts of `DropdownMenu`, horizontal or
  vertical.
- `Table`: core, base styles and `icons` layer, on native elements, with a named scroll region, a sticky head, sort
  buttons, and selected and empty rows. It works with any table engine or none.
- `Pagination`: core, base styles and `icons` layer, with links (or a router's) and buttons, and `pageRange` for which
  page numbers to show. The app owns the current page.
- `Calendar`: core, base styles and `icons` layer, on `@daypicker/react`, a new optional peer.
- `DatePicker`: core, base styles, `motion` and `icons` layers, on `Popover` and `Calendar`; works in `Field` and
  `Form`.
- The gallery is now a site with a page per component: anatomy, playground, examples with their code, keyboard,
  API, theming, search and an x-ray of the parts.
- `Select.Group`, `Select.GroupLabel` and `Select.Separator`.
- `Select` can be used from a server component: it failed to build in one.
- `Select.Content` takes the positioning props of Base UI's `Positioner`, and `container`.
- A select in an invalid field has a `--ui-danger` border.
- The popup stays inside the viewport, and long values in the trigger align to the start.
- The stylesheet defaults to `color-scheme: light` instead of following the system, and a `:root` of the app
  overrides it and the tokens.
