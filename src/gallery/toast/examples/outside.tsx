import { Toast } from "../../../toast";
import { CloseIcon } from "../../../toast/icons";

// Made outside React, so that any code can add a toast: a store, a request handler, a socket.
const messages = Toast.createToastManager();

function copyLink() {
  messages.add({ title: "Link copied", description: "Paste it wherever it is wanted.", type: "success" });
}

function Toasts() {
  return Toast.useToastManager().toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast} swipeDirection={["up", "right"]}>
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
        <Toast.Close aria-label="Dismiss" icon={<CloseIcon />} />
      </Toast.Content>
    </Toast.Root>
  ));
}

export default function Link() {
  return (
    <Toast.Provider toastManager={messages}>
      <button type="button" onClick={copyLink}>
        Copy the link
      </button>
      <Toast.Viewport aria-label="Link news">
        <Toasts />
      </Toast.Viewport>
    </Toast.Provider>
  );
}
