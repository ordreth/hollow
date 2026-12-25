import { Toast } from "../../../toast";
import { CloseIcon } from "../../../toast/icons";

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

function Payment() {
  const { add } = Toast.useToastManager();
  const fail = () =>
    add({
      title: "Payment refused",
      description: "Check the card and try once more.",
      type: "error",
      // said at once, over whatever a screen reader was saying
      priority: "high",
      // stays until it is dismissed
      timeout: 0,
    });
  return (
    <button type="button" onClick={fail}>
      Pay the bill
    </button>
  );
}

export default function Urgent() {
  return (
    <Toast.Provider>
      <Payment />
      <Toast.Viewport aria-label="Payment news">
        <Toasts />
      </Toast.Viewport>
    </Toast.Provider>
  );
}
