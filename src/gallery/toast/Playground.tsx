import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Toast, type ToastObject } from "../../toast";
import { CloseIcon } from "../../toast/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle } from "../ui/Controls";

const places = ["bottom right", "bottom left", "top"] as const;
const kinds = ["plain", "success", "error"] as const;

// where it sits is plain CSS of the app: what is shown is what runs
const placements: Record<
  (typeof places)[number],
  { name: string; css: string; swipe?: ("up" | "down" | "left" | "right")[] }
> = {
  "bottom right": { name: "at-bottom-right", css: "/* the bottom corner is what toast.css does */" },
  "bottom left": {
    name: "at-bottom-left",
    css: ".at-bottom-left {\n  inset-inline: 1rem auto;\n}",
    swipe: ["down", "left"],
  },
  top: {
    name: "at-top",
    swipe: ["up", "right"],
    css: `.at-top {
  --ui-toast-rise: 1;
  inset-block: 1rem auto;
  inset-inline: 0;
  margin-inline: auto;
}
.at-top > [data-part="toast-root"] {
  inset-block: 0 auto;
  transform-origin: top center;
}`,
  },
};

const words = {
  plain: ["The cave answered", "Something came back from the dark."],
  success: ["Saved", "Every last stalactite of it."],
  error: ["The rope slipped", "Nothing was lost. Try again."],
} as const;

type Event = { id: number; text: string };

function Play() {
  const still = useReducedMotion();
  const { add, close, toasts } = Toast.useToastManager();
  const [place, setPlace] = useState<(typeof places)[number]>("bottom right");
  const [kind, setKind] = useState<(typeof kinds)[number]>("plain");
  const [on, setOn] = useState({ surface: true, icons: true, action: false, stays: false, urgent: false });
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const [tape, setTape] = useState<Event[]>([]);
  const [sent, setSent] = useState(0);
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const { name, css, swipe } = placements[place];
  const waiting = toasts.filter((toast) => toast.transitionStatus !== "ending").length;
  // takes the surface off these toasts only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const record = (text: string) =>
    setTape((events) => [...events.slice(-3), { id: (events.at(-1)?.id ?? 0) + 1, text }]);

  const send = () => {
    const number = sent + 1;
    setSent(number);
    record(`added: ${number}`);
    const [title, description] = words[kind];
    add({
      title,
      description,
      ...(kind !== "plain" && { type: kind }),
      ...(on.stays && { timeout: 0 }),
      ...(on.urgent && { priority: "high" as const }),
      ...(on.action && { actionProps: { children: "Answer", onClick: () => record(`answered: ${number}`) } }),
      onClose: () => record(`closed: ${number}`),
    });
  };

  const options = [
    kind !== "plain" && `type: "${kind}"`,
    on.stays && "timeout: 0",
    on.urgent && 'priority: "high"',
    on.action && 'actionProps: { children: "Answer", onClick: answer }',
  ].filter(Boolean);
  const code = [
    'import { Toast } from "@ordreth/hollow/toast";',
    on.surface && 'import "@ordreth/hollow/toast/toast.css";',
    on.icons && 'import { CloseIcon } from "@ordreth/hollow/toast/icons";',
    "",
    "// in a component inside Toast.Provider",
    "const { add } = Toast.useToastManager();",
    `add({ title: "${words[kind][0]}"${options.map((option) => `, ${option}`).join("")} });`,
    "",
    "// and once, for all of them",
    `<Toast.Viewport${name === "at-bottom-right" ? "" : ` className="${name}"`}>`,
    "  {toasts.map((toast) => (",
    `    <Toast.Root key={toast.id} toast={toast}${swipe ? ` swipeDirection={${JSON.stringify(swipe).replaceAll(",", ", ")}}` : ""}>`,
    "      <Toast.Content>",
    "        <Toast.Title />",
    "        <Toast.Description />",
    "        <Toast.Action />",
    `        <Toast.Close aria-label="Dismiss" ${on.icons ? "icon={<CloseIcon />}" : 'icon="×"'} />`,
    "      </Toast.Content>",
    "    </Toast.Root>",
    "  ))}",
    "</Toast.Viewport>",
  ];

  return (
    <div className="playground">
      <style>{css}</style>
      <div ref={setBox} className="stage toast-stage">
        <span className={`toast-rings at-${place.replace(" ", "-")}`} aria-hidden="true">
          {sent > 0 &&
            !still &&
            [0, 1, 2].map((ring) => (
              <motion.i
                key={`${sent}-${ring}`}
                initial={{ scale: 0, opacity: 0.9 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{ duration: 1.1, delay: ring * 0.14, ease: "easeOut" }}
              />
            ))}
        </span>
        <motion.span
          key={waiting}
          className="toast-count"
          aria-hidden="true"
          initial={still ? false : { scale: 1.6, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.5 }}
        >
          {waiting}
        </motion.span>
        <div className="toast-send">
          <button type="button" onClick={send}>
            Send a toast
          </button>
          <button type="button" onClick={() => close()}>
            Sweep them away
          </button>
        </div>
        <ol className="toast-tape" aria-label="What happened">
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
        <Toast.Viewport {...bare} aria-label="Playground news" className={`toast-inline ${name}`} container={box}>
          {toasts.map((toast: ToastObject) => (
            <Toast.Root {...bare} key={toast.id} toast={toast} {...(swipe && { swipeDirection: swipe })}>
              <Toast.Content {...bare}>
                <Toast.Title {...bare} />
                <Toast.Description {...bare} />
                <Toast.Action {...bare} />
                <Toast.Close {...bare} aria-label="Dismiss" icon={on.icons ? <CloseIcon /> : "×"} />
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </div>
      <div className="console">
        <Choice label="Place" value={place} options={places} onChange={setPlace} />
        <Choice label="Type" value={kind} options={kinds} onChange={setKind} />
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Icons" on={on.icons} onChange={toggle("icons")} />
          <Toggle label="With an action" on={on.action} onChange={toggle("action")} />
          <Toggle label="Stays until dismissed" on={on.stays} onChange={toggle("stays")} />
          <Toggle label="High priority" on={on.urgent} onChange={toggle("urgent")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
      <Code label="CSS for the place" lang="css">
        {css}
      </Code>
    </div>
  );
}

export function Playground() {
  return (
    <Toast.Provider>
      <Play />
    </Toast.Provider>
  );
}
