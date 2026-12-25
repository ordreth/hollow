import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { AlertDialog } from "../../alert-dialog";
import { CloseIcon } from "../../alert-dialog/icons";
import { springPopup } from "../../alert-dialog/motion";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const tones = ["danger", "calm"] as const;
const escapes = ["answers no", "is refused"] as const;

// how the yes looks is plain CSS of the app: what is shown is what runs
const looks: Record<(typeof tones)[number], { className: string; css: string }> = {
  danger: {
    className: "alert-danger",
    css: ".alert-danger {\n  border-color: transparent;\n  background: var(--ui-danger);\n  color: var(--ui-surface);\n}",
  },
  calm: {
    className: "alert-yes",
    css: ".alert-yes {\n  border-color: transparent;\n  background: var(--ui-accent);\n  color: var(--ui-surface);\n}",
  },
};

const hoard = Array.from({ length: 8 }, (_, index) => index);

type Event = { id: number; text: string };

export function Playground() {
  const still = useReducedMotion();
  const [tone, setTone] = useState<(typeof tones)[number]>("danger");
  const [onEscape, setOnEscape] = useState<(typeof escapes)[number]>("answers no");
  const [on, setOn] = useState({ surface: true, icons: true, motion: true });
  const [emptied, setEmptied] = useState(false);
  const [tape, setTape] = useState<Event[]>([]);
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });
  const say = (text: string) => setTape((events) => [...events.slice(-3), { id: (events.at(-1)?.id ?? 0) + 1, text }]);

  const { className, css } = looks[tone];
  const refuses = onEscape === "is refused";
  // takes the surface off this one dialog only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const code = [
    'import { AlertDialog } from "@ordreth/hollow/alert-dialog";',
    on.surface && 'import "@ordreth/hollow/alert-dialog/alert-dialog.css";',
    on.icons && 'import { CloseIcon } from "@ordreth/hollow/alert-dialog/icons";',
    on.motion && 'import { springPopup } from "@ordreth/hollow/alert-dialog/motion";',
    "",
    refuses && "<AlertDialog.Root",
    refuses && "  onOpenChange={(open, details) => {",
    refuses && '    if (details.reason === "escape-key") details.cancel();',
    refuses && "  }}",
    refuses ? ">" : "<AlertDialog.Root>",
    "  <AlertDialog.Trigger>Empty the cave</AlertDialog.Trigger>",
    `  <AlertDialog.Content${on.motion ? " render={springPopup}" : ""}>`,
    "    <AlertDialog.Title>Empty the cave?</AlertDialog.Title>",
    "    <AlertDialog.Description>…</AlertDialog.Description>",
    "    <AlertDialog.Close>Keep them</AlertDialog.Close>",
    `    <AlertDialog.Close className="${className}" onClick={empty}>Empty it</AlertDialog.Close>`,
    `    <AlertDialog.Close aria-label="Close the question" ${on.icons ? "icon={<CloseIcon />}" : 'icon="×"'} />`,
    "  </AlertDialog.Content>",
    "</AlertDialog.Root>",
  ];

  return (
    <div className="playground">
      <div className="stage alert-stage">
        <div className="alert-hoard" aria-hidden="true">
          {hoard.map((index) => (
            <motion.i
              key={index}
              animate={emptied ? { scale: 0, rotate: 45, y: 60 } : { scale: 1, rotate: 0, y: 0 }}
              transition={still ? { duration: 0 } : { type: "spring", bounce: 0.35, delay: index * 0.04 }}
            />
          ))}
        </div>
        <AlertDialog.Root
          onOpenChange={(next, details) => {
            if (refuses && details.reason === "escape-key") {
              details.cancel();
              say("refused: escape-key");
              return;
            }
            // asked again, it is all there again
            if (next) setEmptied(false);
            say(`${next ? "open" : "closed"}: ${details.reason}`);
          }}
        >
          <AlertDialog.Trigger {...bare}>Empty the cave</AlertDialog.Trigger>
          <AlertDialog.Content {...bare} {...(on.motion && { render: springPopup })}>
            <AlertDialog.Title {...bare}>Empty the cave?</AlertDialog.Title>
            <AlertDialog.Description {...bare}>
              Press beside this box as often as you like. It wants an answer.
            </AlertDialog.Description>
            <div className="alert-actions">
              <AlertDialog.Close {...bare}>Keep them</AlertDialog.Close>
              <AlertDialog.Close {...bare} className={className} onClick={() => setEmptied(true)}>
                Empty it
              </AlertDialog.Close>
            </div>
            <AlertDialog.Close {...bare} aria-label="Close the question" icon={on.icons ? <CloseIcon /> : "×"} />
          </AlertDialog.Content>
        </AlertDialog.Root>
        <ol className="alert-tape" aria-label="What happened">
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
        <Choice label="The yes" value={tone} options={tones} onChange={setTone} />
        <Choice label="Escape" value={onEscape} options={escapes} onChange={setOnEscape} />
        <fieldset>
          <legend>Layers</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icons" on={on.icons} onChange={toggle("icons")} />
          <Toggle label="Motion" on={on.motion} onChange={toggle("motion")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
      <Code label="CSS for the yes" lang="css">
        {css}
      </Code>
    </div>
  );
}
