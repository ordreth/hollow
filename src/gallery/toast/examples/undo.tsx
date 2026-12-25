import { useState } from "react";
import { Toast } from "../../../toast";
import { CloseIcon } from "../../../toast/icons";

function Toasts() {
  return Toast.useToastManager().toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
        <Toast.Action />
        <Toast.Close aria-label="Dismiss" icon={<CloseIcon />} />
      </Toast.Content>
    </Toast.Root>
  ));
}

function Letter() {
  const { add, close } = Toast.useToastManager();
  const [kept, setKept] = useState(true);
  const remove = () => {
    setKept(false);
    // one id, so that pressing again refreshes the toast instead of stacking another
    const id = "letter";
    add({
      id,
      title: "Letter deleted",
      description: "You have a moment to change your mind.",
      timeout: 10_000,
      actionProps: {
        children: "Undo",
        onClick: () => {
          setKept(true);
          close(id);
        },
      },
    });
  };
  return (
    <button type="button" onClick={remove}>
      {kept ? "Delete the letter" : "Deleted. Again?"}
    </button>
  );
}

export default function Undo() {
  return (
    <Toast.Provider>
      <Letter />
      <Toast.Viewport aria-label="Letter news">
        <Toasts />
      </Toast.Viewport>
    </Toast.Provider>
  );
}
