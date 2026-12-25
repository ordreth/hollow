# Architecture

Hollow UI is a hollow shell: a small, accessible, predictable core that works on its own, and looks and behaviour
that are attached only where they are wanted. These rules hold for every component. `src/select/` is the worked
example; copy its shape.

A rule that a check can enforce is enforced by `scripts/check.sh`. Changing a rule is a decision of its own, made
before the code that would break it.

## Three layers

| Layer | Where | What it holds | What it may import |
|---|---|---|---|
| Core | `src/<component>/index.tsx` | behaviour, focus, keyboard, ARIA, the names of the parts | React and Base UI (rule 1 names the exception) |
| Surface | `src/<component>/<component>.css` | plain CSS over `data-*`, imported by whoever wants it | `src/styles/tokens.css` |
| Enhancer | `src/<component>/<layer>.tsx` | motion, icons, virtualisation, shortcuts | one optional peer |

1. The core has no style and imports no optional peer (`scripts/check-optional-peers.mjs`). One exception: the cores
   of `Calendar`, and of `DatePicker` on it, are built on `@daypicker/react`, so only an app that uses them installs it.
2. A component never imports CSS. The surface is one `import "@ordreth/hollow/<component>/<component>.css"` away.
3. An enhancer plugs into a slot or into `render`. The core never knows it exists.
4. A simple transition is CSS. JavaScript animation is an enhancer.

## Files and exports

- One folder of `src/` per component. Every file in it is a public entry: `./<component>` and
  `./<component>/<layer>`. `exports` in `package.json` is written by the build; do not edit it by hand.
- Code that is not public goes in `src/internal/`. Share it there only when a second component needs it.
- There is no root entry and no barrel: an app pays only for what it names.

## API

- **Compound parts, no feature flags.** `Root`, `Trigger`, `Content`, `Item`, exported as one object named after
  the component. No `animated`, `searchable` or `hasIcon` props.
- **Slots are elements:** `icon`, `leading`, `indicator` take a `ReactNode`, so any icon set fits. A slot's content
  is decorative.
- **Escape hatches are Base UI's:** `className`, `style` and `render`. There is no `asChild`.
- **Nothing is swallowed.** A part passes every prop on to its Base UI part, and `value`, `defaultValue` and
  `onValueChange` keep Base UI's meaning.
- **A different behaviour is a different component.** A searchable select is a combobox in ARIA, with its own
  keyboard model: it is `Combobox`, not a `Select` with a search box.

## React

- React 19 and newer. `ref` is a prop: no `forwardRef`.
- The package is built with the React Compiler: no `useMemo`, `useCallback` or `memo` without a measurement.
- A core and its icons start with `"use no memo"`: they hold no state, and a server component must be able to import
  them. No `"use client"` there either: it would stop `Select.Trigger` from being reached on the server.
  One exception: the `Calendar` core says `"use client"`, because its engine creates a context on import and has no
  directive of its own. It is one component, not an object of parts, so a server component can still render it.
- No `useEffect` to copy props or state into other state. Derive it while rendering, or let Base UI hold it.
- Every exported prop type has a name and is exported.

## Styling

- Parts are marked `data-part="<component>-<part>"`; state comes from Base UI's `data-*` attributes.
- Everything sits in `@layer components`, so the styles of the app win.
- Colors, radius, shadow, duration and stacking come from tokens (`--ui-*`). No literal color in a component.
- No CSS-in-JS. Tailwind is for the gallery only and never for what is published.
- `prefers-reduced-motion` is honoured by CSS transitions and by every enhancer.

## Accessibility and safety

- Anything interactive is built on a Base UI part; the grid of `Calendar`, which Base UI does not have, is
  react-day-picker's. Writing focus management or ARIA by hand needs a reason at the code and a keyboard test.
- Every control can be given an accessible name, and the examples give it one.
- No `dangerouslySetInnerHTML`, no `eval`, no network request, no storage, no telemetry.

## Dependencies

`@base-ui/react` is the only dependency. A library that only some users need is an optional peer (and a dev
dependency), imported by one enhancer, or by the core of the one component built on it (rule 1). Any other new
dependency is a decision, not a detail.

## A component is done when

1. the core works with no CSS and no optional peer, and has a unit test;
2. the gallery (`src/gallery/`, one page per component, listed in `components.ts`) shows it with the code that runs,
   in every state, and the screenshots were looked at;
3. behaviour and accessibility (`e2e/<component>/ui.spec.ts`): keyboard, pointer and touch in Chromium, Firefox,
   WebKit and on a phone, and axe on it open, light and dark, in all of them but Firefox (`e2e/shared.ts` says why);
4. style, security and performance (`e2e/<component>/consumer.spec.ts`): the packed package in a blank app under a strict
   Content Security Policy keeps its looks, lets the app's styles win, stays on a narrow screen and stays fast;
5. every published file has a size budget and passes `scripts/check-published.mjs`;
6. it renders on a server, `docs/components.md` shows its smallest use, and `CHANGELOG.md` names it;
7. `scripts/check.sh` passes.

What a test found is written as a test.

## Scope

The components listed in `src/gallery/components.ts`. A new one is a decision.

**Our parts, their engine.** We do not rewrite an engine, and we do not hide one behind an API of our own.

| Kind of library | What we do |
|---|---|
| Behaviour in Base UI | We build the component on it |
| An engine with no markup (TanStack Table, TanStack Virtual) | We ship parts and styles with no dependency; the app runs the engine and the gallery shows how. Glue that keeps repeating may become a layer |
| One that draws everything (charts, rich text editors) | Not in this package |

A wrapper would be a second, smaller API of a large library to write, document and follow. `Calendar` is the one
exception to the first two rows: Base UI has none, so it is built on react-day-picker, an optional peer.
