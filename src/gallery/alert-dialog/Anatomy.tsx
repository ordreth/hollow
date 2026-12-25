import { motion } from "motion/react";
import { useState } from "react";
import { AlertDialog } from "../../alert-dialog";
import { CloseIcon } from "../../alert-dialog/icons";
import { springPopup } from "../../alert-dialog/motion";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one dialog
const W = 264;
const BUTTON = 40;
const TOP = BUTTON + 12;
const HEIGHT = 190;
const TITLE = TOP + 18;
const TEXT = TOP + 54;
const ACTIONS = TOP + HEIGHT - 58;
const STAY = W - 204;
const LEAVE = W - 104;
const ANSWER = 88;

type Seen = { open: boolean; title: string };

function Behaviour({ open }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 12 }}>aria-haspopup="dialog" aria-expanded="{String(open)}"</code>
      <code style={{ top: TOP - 6 }}>role="alertdialog", modal</code>
      <code style={{ top: TITLE + 4 }}>aria-labelledby → Title</code>
      <code style={{ top: TEXT + 8 }}>aria-describedby → Description</code>
      <code style={{ top: ACTIONS - 18 }}>a press outside: ignored</code>
      <code style={{ top: ACTIONS + 12 }}>first answer gets focus</code>
    </div>
  );
}

function Core() {
  const box = (name: string, top: number, height: number, left = 0, width = W) => (
    <span style={{ top, height, left, width }}>{name}</span>
  );
  return (
    <div className="bones">
      {box("Trigger", 0, BUTTON, 0, 150)}
      {box("Content", TOP, HEIGHT)}
      {box("Title", TITLE, 28, 16, 180)}
      {box("Description", TEXT, 46, 16, W - 32)}
      {box("Close", ACTIONS, BUTTON, STAY, ANSWER)}
      {box("Close", ACTIONS, BUTTON, LEAVE, ANSWER)}
    </div>
  );
}

function Surface({ open, title }: Seen) {
  const at = { position: "absolute", margin: 0 } as const;
  const answer = { ...at, top: ACTIONS, width: ANSWER, height: BUTTON };
  return (
    <>
      <div
        data-part="alert-dialog-trigger"
        data-popup-open={open || undefined}
        style={{ ...at, top: 0, width: 150, height: BUTTON }}
      >
        Leave the cave
      </div>
      <div style={{ opacity: open ? 1 : 0.6, transition: "opacity 200ms" }}>
        <div data-part="alert-dialog-popup" style={{ ...at, top: TOP, width: W, height: HEIGHT }} />
        <div
          data-part="alert-dialog-title"
          style={{ ...at, top: TITLE, left: 16, width: W - 60, overflow: "hidden", whiteSpace: "nowrap" }}
        >
          {title}
        </div>
        <div
          data-part="alert-dialog-description"
          style={{ ...at, top: TEXT, left: 16, width: W - 32, fontSize: "0.85rem" }}
        >
          The echo will not follow you out.
        </div>
        <div data-part="alert-dialog-close" style={{ ...answer, left: STAY }}>
          Stay
        </div>
        <div data-part="alert-dialog-close" style={{ ...answer, left: LEAVE }}>
          Leave
        </div>
      </div>
    </>
  );
}

function Icons() {
  return (
    <div className="marks">
      <span style={{ top: TITLE + 4, left: W - 32 }}>
        <CloseIcon />
      </span>
    </div>
  );
}

export function Anatomy() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("Leave the cave?");
  const [answer, setAnswer] = useState("");
  const seen: Seen = { open, title };

  // back to front: each plane is drawn from the state of the dialog beside them
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Modal, focus, Escape and roles, from Base UI",
      hollow: true,
      node: <Behaviour {...seen} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "alert-dialog.css over data attributes", node: <Surface {...seen} /> },
    { name: "Icons", text: "Any element, in a slot", node: <Icons /> },
    {
      name: "Motion",
      text: "A spring, attached with render",
      hollow: true,
      node: (
        <svg
          className="curve"
          viewBox={`0 0 ${W} ${TOP + HEIGHT}`}
          width={W}
          height={TOP + HEIGHT}
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            key={String(open)}
            d={`M8 ${TOP + HEIGHT - 16} C 60 ${TOP + 30}, 110 ${TOP - 30}, 150 ${TOP + 30} S 214 ${TOP + 48}, ${W - 8} ${TOP + 38}`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
        </svg>
      ),
    },
  ];

  return (
    <Exploder planes={planes} width={W} height={TOP + HEIGHT}>
      <div className="driver">
        <label htmlFor="alert-title">Question</label>
        <input id="alert-title" className="alert-field" value={title} onChange={(e) => setTitle(e.target.value)} />
        <AlertDialog.Root open={open} onOpenChange={(next) => setOpen(next)}>
          <AlertDialog.Trigger>Open the specimen</AlertDialog.Trigger>
          <AlertDialog.Content render={springPopup}>
            <AlertDialog.Title>{title}</AlertDialog.Title>
            <AlertDialog.Description>The echo will not follow you out.</AlertDialog.Description>
            <div className="alert-actions">
              <AlertDialog.Close onClick={() => setAnswer("You stayed.")}>Stay</AlertDialog.Close>
              <AlertDialog.Close className="alert-yes" onClick={() => setAnswer("You left.")}>
                Leave
              </AlertDialog.Close>
            </div>
            <AlertDialog.Close aria-label="Close the specimen" icon={<CloseIcon />} />
          </AlertDialog.Content>
        </AlertDialog.Root>
        <p>{answer || "Change the question, open it, answer it."}</p>
      </div>
    </Exploder>
  );
}
