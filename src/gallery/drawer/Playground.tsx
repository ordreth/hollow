import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Drawer } from "../../drawer";
import { CloseIcon } from "../../drawer/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const edges = ["bottom", "top", "left", "right"] as const;
const modes = ["modal", "trap focus", "not modal"] as const;
const directions = { bottom: "down", top: "up", left: "left", right: "right" } as const;
// the strip of the little phone the drawer comes out of
const lit = {
  bottom: { inset: "auto 0.5rem 0.5rem", height: "4rem" },
  top: { inset: "0.5rem 0.5rem auto", height: "4rem" },
  left: { inset: "0.5rem auto 0.5rem 0.5rem", width: "4rem" },
  right: { inset: "0.5rem 0.5rem 0.5rem auto", width: "4rem" },
};
const points = [0.45, 1];

type Event = { id: number; text: string };

export function Playground() {
  const still = useReducedMotion();
  const [edge, setEdge] = useState<(typeof edges)[number]>("bottom");
  const [mode, setMode] = useState<(typeof modes)[number]>("modal");
  const [on, setOn] = useState({ surface: true, icons: true, snap: false, long: false, stays: false });
  const [open, setOpen] = useState(false);
  const [tape, setTape] = useState<Event[]>([]);
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const modal = mode === "modal" ? true : mode === "trap focus" ? ("trap-focus" as const) : false;
  const direction = directions[edge];
  // snap points are heights: only a drawer from below or above has them
  const snaps = on.snap && (edge === "bottom" || edge === "top");
  // takes the surface off this one drawer only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const rootProps = [
    direction !== "down" && `swipeDirection="${direction}"`,
    snaps && "snapPoints={[0.45, 1]}",
    mode === "trap focus" && 'modal="trap-focus"',
    mode === "not modal" && "modal={false}",
    on.stays && "disablePointerDismissal",
  ]
    .filter(Boolean)
    .map((prop) => ` ${prop}`)
    .join("");
  const contentProps = [modal === false && " backdrop={null}", snaps && ' style={{ height: "100%" }}']
    .filter(Boolean)
    .join("");
  const code = [
    'import { Drawer } from "@ordreth/hollow/drawer";',
    on.surface && 'import "@ordreth/hollow/drawer/drawer.css";',
    on.icons && 'import { CloseIcon } from "@ordreth/hollow/drawer/icons";',
    "",
    `<Drawer.Root${rootProps}>`,
    "  <Drawer.Trigger>Open the drawer</Drawer.Trigger>",
    `  <Drawer.Content${contentProps}>`,
    "    <Drawer.Title>A hollow drawer</Drawer.Title>",
    "    <Drawer.Body>…</Drawer.Body>",
    "    <Drawer.Close>Done</Drawer.Close>",
    `    <Drawer.Close aria-label="Shut the drawer" ${on.icons ? "icon={<CloseIcon />}" : 'icon="×"'} />`,
    "  </Drawer.Content>",
    "</Drawer.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage drawer-stage">
        <motion.div
          className="drawer-phone"
          aria-hidden="true"
          animate={{ scale: open && !still ? 0.92 : 1 }}
          transition={still ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.35 }}
        >
          <motion.i
            layout={!still}
            style={lit[edge]}
            animate={{ opacity: open ? 0.9 : 0.35 }}
            transition={{ duration: still ? 0 : 0.3 }}
          />
        </motion.div>
        <Drawer.Root
          swipeDirection={direction}
          {...(snaps && { snapPoints: points })}
          // said from the start: Base UI warns when the one it starts at appears later
          defaultSnapPoint={0.45}
          modal={modal}
          disablePointerDismissal={on.stays}
          onOpenChange={(next, details) => {
            setOpen(next);
            setTape((events) => [
              ...events.slice(-3),
              { id: (events.at(-1)?.id ?? 0) + 1, text: `${next ? "open" : "closed"}: ${details.reason}` },
            ]);
          }}
        >
          <Drawer.Trigger {...bare}>Open the drawer</Drawer.Trigger>
          <Drawer.Content
            {...bare}
            {...(snaps && { style: { height: "100%" } })}
            {...(modal === false && { backdrop: null })}
          >
            <Drawer.Title {...bare}>A hollow drawer</Drawer.Title>
            <Drawer.Body {...bare} role="region" aria-label="What is in the drawer" tabIndex={0}>
              <Drawer.Description {...bare}>
                Close it in as many ways as you can find, and read them off the tape.
              </Drawer.Description>
              {on.long &&
                ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"].map((shelf) => (
                  <p key={shelf} style={{ paddingBlock: "1.5rem" }}>
                    Shelf {shelf}. Keep scrolling.
                  </p>
                ))}
            </Drawer.Body>
            <div className="drawer-actions">
              <Drawer.Close {...bare}>Done</Drawer.Close>
            </div>
            <Drawer.Close {...bare} aria-label="Shut the drawer" icon={on.icons ? <CloseIcon /> : "×"} />
          </Drawer.Content>
        </Drawer.Root>
        <ol className="drawer-tape" aria-label="What happened">
          <AnimatePresence initial={false} mode="popLayout">
            {tape.map((event) => (
              <motion.li
                key={event.id}
                layout={!still}
                initial={still ? false : { opacity: 0, y: 16, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: still ? 0 : 0.15 } }}
              >
                {event.text}
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
      <div className="console">
        <Choice label="Edge" value={edge} options={edges} onChange={setEdge} />
        <Choice label="Modality" value={mode} options={modes} onChange={setMode} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icons" on={on.icons} onChange={toggle("icons")} />
          <Toggle label="Snap points" on={on.snap} onChange={toggle("snap")} />
          <Toggle label="Long content" on={on.long} onChange={toggle("long")} />
          <Toggle label="Stays on press outside" on={on.stays} onChange={toggle("stays")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
