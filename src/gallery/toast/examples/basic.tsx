import { Toast } from "../../../toast";
import { CloseIcon } from "../../../toast/icons";

// The list is yours: one Root for every toast the manager holds.
function Toasts() {
  return Toast.useToastManager().toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
        <Toast.Close aria-label="Dismiss" icon={<CloseIcon />} />
      </Toast.Content>
    </Toast.Root>
  ));
}

function Save() {
  const { add } = Toast.useToastManager();
  return (
    <button type="button" onClick={() => add({ title: "Draft saved", description: "Pick it up whenever you like." })}>
      Save the draft
    </button>
  );
}

export default function Draft() {
  return (
    <Toast.Provider>
      <Save />
      <Toast.Viewport aria-label="Draft news">
        <Toasts />
      </Toast.Viewport>
    </Toast.Provider>
  );
}
