import { useState } from "react";
import { Toast, type ToastObject } from "../../toast";
import { CloseIcon } from "../../toast/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one toast
const W = 264;
const HEIGHT = 190;
const CARD = 70;
const CARD_HEIGHT = 112;
const TITLE = CARD + 14;
const TEXT = CARD + 40;
const ACTION = CARD + 68;

type Seen = { count: number; title: string };

function Behaviour({ count }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 8 }}>role="region" aria-live="polite"</code>
      <code style={{ top: CARD - 12 }}>role="dialog" tabindex="0"</code>
      <code style={{ top: TITLE + 2 }}>aria-labelledby → Title</code>
      <code style={{ top: TEXT + 6 }}>aria-describedby → Description</code>
      <code style={{ top: ACTION + 8 }}>F6, Escape, swipe: {count} in the stack</code>
    </div>
  );
}

function Core() {
  const box = (name: string, top: number, height: number, left = 0, width = W, alignItems = "center") => (
    <span style={{ top, height, left, width, alignItems }}>{name}</span>
  );
  return (
    <div className="bones">
      {box("Viewport", 0, HEIGHT, 0, W, "flex-start")}
      {box("Root", CARD, CARD_HEIGHT)}
      {box("Title", TITLE, 24, 14, 190)}
      {box("Description", TEXT, 24, 14, W - 28)}
      {box("Action", ACTION, 32, 14, 80)}
      {box("Close", CARD + 8, 32, W - 40, 32)}
    </div>
  );
}

function Surface({ count, title }: Seen) {
  const at = { position: "absolute", margin: 0 } as const;
  const line = { ...at, left: 14, overflow: "hidden", whiteSpace: "nowrap" } as const;
  return (
    <>
      {/* as many cards behind as there are toasts, up to the limit */}
      {[2, 1, 0]
        .filter((index) => index < Math.max(count, 1))
        .map((index) => (
          <div
            key={index}
            data-part="toast-root"
            style={{
              ...at,
              inset: "auto",
              top: CARD - index * 14,
              left: index * 8,
              width: W - index * 16,
              height: CARD_HEIGHT,
              zIndex: 3 - index,
              transform: "none",
              opacity: count ? 1 : 0.6,
            }}
          />
        ))}
      <div style={{ position: "relative", zIndex: 4, opacity: count ? 1 : 0.6, transition: "opacity 200ms" }}>
        <div data-part="toast-title" style={{ ...line, top: TITLE, width: W - 60 }}>
          {title}
        </div>
        <div data-part="toast-description" style={{ ...line, top: TEXT, width: W - 28 }}>
          It waits for you to read it.
        </div>
        <div data-part="toast-action" style={{ ...at, top: ACTION, left: 14, width: 80, height: 32 }}>
          Reply
        </div>
      </div>
    </>
  );
}

function Icons() {
  return (
    <div className="marks">
      <span style={{ top: CARD + 16, left: W - 32 }}>
        <CloseIcon />
      </span>
    </div>
  );
}

function Exploded() {
  const { add, update, toasts } = Toast.useToastManager();
  const [title, setTitle] = useState("A new echo");
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const seen: Seen = { count: toasts.filter((toast) => toast.transitionStatus !== "ending").length, title };
  const rename = (next: string) => {
    setTitle(next);
    for (const toast of toasts) update(toast.id, { title: next });
  };
  const drop = () =>
    add({ title, description: "It waits for you to read it.", timeout: 0, actionProps: { children: "Reply" } });

  // back to front: each plane is drawn from the state of the toasts beside them
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "Timers, F6, swipes and announcements, from Base UI",
      hollow: true,
      node: <Behaviour {...seen} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "toast.css over data attributes", node: <Surface {...seen} /> },
    { name: "Icons", text: "Any element, in a slot", node: <Icons /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver toast-driver">
        <label htmlFor="toast-specimen">Specimen words</label>
        <input id="toast-specimen" className="toast-field" value={title} onChange={(e) => rename(e.target.value)} />
        <div className="toast-try">
          <button type="button" onClick={drop}>
            Drop a specimen
          </button>
        </div>
        {/* in a box of the panel, so that it can stay while the planes are turned */}
        <div ref={setBox} className="toast-box">
          {!seen.count && <p>Drop a few, rename them, and every layer follows.</p>}
        </div>
        <Toast.Viewport aria-label="Specimens" className="toast-inline" container={box}>
          {toasts.map((toast: ToastObject) => (
            <Toast.Root key={toast.id} toast={toast}>
              <Toast.Content>
                <Toast.Title />
                <Toast.Description />
                <Toast.Action />
                <Toast.Close aria-label="Dismiss the specimen" icon={<CloseIcon />} />
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </div>
    </Exploder>
  );
}

export function Anatomy() {
  return (
    <Toast.Provider>
      <Exploded />
    </Toast.Provider>
  );
}
