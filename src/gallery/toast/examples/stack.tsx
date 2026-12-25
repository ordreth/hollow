import { useRef } from "react";
import { Toast } from "../../../toast";

function Toasts() {
  return Toast.useToastManager().toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <Toast.Title />
        <Toast.Close>Got it</Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}

const news = ["A bat joined", "The build passed", "Two files changed", "Lunch is here"];

function Buttons() {
  const { add, close } = Toast.useToastManager();
  const sent = useRef(0);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      <button type="button" onClick={() => add({ title: news[sent.current++ % news.length], timeout: 8000 })}>
        Send some news
      </button>
      {/* without an id, close() takes them all */}
      <button type="button" onClick={() => close()}>
        Clear the news
      </button>
    </div>
  );
}

export default function Stack() {
  return (
    // three show at once; older ones wait behind and come back as those go
    <Toast.Provider limit={3}>
      <Buttons />
      <Toast.Viewport aria-label="Team news">
        <Toasts />
      </Toast.Viewport>
    </Toast.Provider>
  );
}
