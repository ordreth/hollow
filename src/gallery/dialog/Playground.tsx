import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Dialog } from "../../dialog";
import { CloseIcon } from "../../dialog/icons";
import { springPopup } from "../../dialog/motion";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const places = ["center", "top", "side", "bottom"] as const;
const modes = ["modal", "trap focus", "not modal"] as const;

// where it sits is plain CSS of the app: what is shown is what runs
const placements: Record<(typeof places)[number], { viewport?: string; popup?: string; css: string }> = {
  center: { css: "/* centred is what dialog.css does */" },
  top: { popup: "at-top", css: ".at-top {\n  margin-block: 4vh auto;\n}" },
  side: {
    viewport: "at-side",
    popup: "side-panel",
    css: `.at-side {
  align-items: flex-end;
  padding: 0;
}
.side-panel {
  width: min(24rem, 100%);
  min-height: 100%;
  margin: 0;
  border-width: 0 0 0 1px;
  border-radius: 0;
}
.side-panel:is([data-starting-style], [data-ending-style]) {
  transform: translateX(100%);
}`,
  },
  bottom: {
    viewport: "at-bottom",
    popup: "bottom-panel",
    css: `.at-bottom {
  padding: 3rem 0 0;
}
.bottom-panel {
  width: min(40rem, 100%);
  margin-block: auto 0;
  border-radius: var(--ui-radius) var(--ui-radius) 0 0;
}
.bottom-panel:is([data-starting-style], [data-ending-style]) {
  transform: translateY(100%);
}`,
  },
};

type Event = { id: number; text: string };

export function Playground() {
  const still = useReducedMotion();
  const [place, setPlace] = useState<(typeof places)[number]>("center");
  const [mode, setMode] = useState<(typeof modes)[number]>("modal");
  const [on, setOn] = useState({ surface: true, icons: true, motion: true, long: false, stays: false });
  const [open, setOpen] = useState(false);
  const [tape, setTape] = useState<Event[]>([]);
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const modal = mode === "modal" ? true : mode === "trap focus" ? ("trap-focus" as const) : false;
  const { viewport, popup, css } = placements[place];
  // takes the surface off this one dialog only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const rootProps = `${mode === "modal" ? "" : mode === "trap focus" ? ' modal="trap-focus"' : " modal={false}"}${on.stays ? " disablePointerDismissal" : ""}`;
  const contentProps = [
    modal === false && "backdrop={null}",
    viewport && `viewport={{ className: "${viewport}" }}`,
    popup && `className="${popup}"`,
    on.motion && "render={springPopup}",
  ]
    .filter(Boolean)
    .join(" ");
  const code = [
    'import { Dialog } from "@ordreth/hollow/dialog";',
    on.surface && 'import "@ordreth/hollow/dialog/dialog.css";',
    on.icons && 'import { CloseIcon } from "@ordreth/hollow/dialog/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/dialog/motion";',
    "",
    `<Dialog.Root${rootProps}>`,
    "  <Dialog.Trigger>Open the dialog</Dialog.Trigger>",
    `  <Dialog.Content${contentProps && ` ${contentProps}`}>`,
    "    <Dialog.Title>A hollow window</Dialog.Title>",
    "    <Dialog.Description>…</Dialog.Description>",
    "    <Dialog.Close>Done</Dialog.Close>",
    `    <Dialog.Close aria-label="Close the window" ${on.icons ? "icon={<CloseIcon />}" : 'icon="×"'} />`,
    "  </Dialog.Content>",
    "</Dialog.Root>",
  ];

  return (
    <div className="playground">
      <style>{css}</style>
      <div className="stage dialog-stage">
        <motion.div
          className="dialog-desk"
          aria-hidden="true"
          animate={open && !still ? { scale: 0.86, rotateX: 18, y: -8 } : { scale: 1, rotateX: 0, y: 0 }}
          transition={still ? { duration: 0 } : { type: "spring", duration: 0.6, bounce: 0.35 }}
        >
          <i />
          <i />
          <i />
          <i />
        </motion.div>
        <Dialog.Root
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
          <Dialog.Trigger {...bare}>Open the dialog</Dialog.Trigger>
          <Dialog.Content
            {...bare}
            {...(on.motion && { render: springPopup })}
            {...(popup && { className: popup })}
            {...(viewport && { viewport: { className: viewport } })}
            {...(modal === false && { backdrop: null })}
          >
            <Dialog.Title {...bare}>A hollow window</Dialog.Title>
            <Dialog.Description {...bare}>
              Close it in as many ways as you can find, and read them off the tape.
            </Dialog.Description>
            {on.long &&
              ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"].map((room) => (
                <p key={room} style={{ paddingBlock: "1.5rem" }}>
                  Room {room}. Keep scrolling.
                </p>
              ))}
            <div className="dialog-actions">
              <Dialog.Close {...bare}>Done</Dialog.Close>
            </div>
            <Dialog.Close {...bare} aria-label="Close the window" icon={on.icons ? <CloseIcon /> : "×"} />
          </Dialog.Content>
        </Dialog.Root>
        <ol className="dialog-tape" aria-label="What happened">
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
        <Choice label="Place" value={place} options={places} onChange={setPlace} />
        <Choice label="Modality" value={mode} options={modes} onChange={setMode} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icons" on={on.icons} onChange={toggle("icons")} />
          <Toggle label="Motion" on={on.motion} onChange={toggle("motion")} />
          <Toggle label="Long content" on={on.long} onChange={toggle("long")} />
          <Toggle label="Stays on press outside" on={on.stays} onChange={toggle("stays")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
      <Code label="CSS for the place" lang="css">
        {css}
      </Code>
    </div>
  );
}
