import { Dialog } from "@ordreth/hollow/dialog";
import { Toast } from "@ordreth/hollow/toast";
import { CloseIcon } from "@ordreth/hollow/toast/icons";

const long = "Administrator_with_full_access_to_billing_members_and_every_workspace_of_the_company";
const manager = Toast.createToastManager();

function Toasts() {
  return Toast.useToastManager().toasts.map((toast) => (
    // the app's own classes have to win over the surface
    <Toast.Root key={toast.id} toast={toast} className={toast.type === "restyled" ? "p-10" : undefined}>
      <Toast.Content>
        <Toast.Title />
        <Toast.Description />
        <Toast.Action />
        <Toast.Close aria-label="Toast dismiss" icon={<CloseIcon />} />
      </Toast.Content>
    </Toast.Root>
  ));
}

// nothing leaves by itself, so that a slow machine finds everything where it was left
const stay = { timeout: 0 };
const buttons = {
  "Toast plain": () =>
    manager.add({ ...stay, title: "Toast plain title", description: long, actionProps: { children: "Toast undo" } }),
  "Toast restyled": () => manager.add({ ...stay, title: "Toast restyled title", type: "restyled" }),
  "Toast urgent": () => manager.add({ ...stay, title: "Toast urgent title", type: "error", priority: "high" }),
  "Toast hundred": () => {
    for (let index = 0; index < 100; index += 1) manager.add({ ...stay, title: `Toast number ${index}` });
  },
  "Toast clear": () => manager.close(),
};

export default function ToastPart() {
  return (
    <Toast.Provider toastManager={manager}>
      <div className="flex flex-wrap gap-2">
        {Object.entries(buttons).map(([name, press]) => (
          <button key={name} type="button" onClick={press}>
            {name}
          </button>
        ))}
        {/* a toast raised from a modal dialog stays usable over it */}
        <Dialog.Root>
          <Dialog.Trigger>Toast window</Dialog.Trigger>
          <Dialog.Content>
            <Dialog.Title>Toast window title</Dialog.Title>
            <button type="button" onClick={buttons["Toast plain"]}>
              Toast from the window
            </button>
          </Dialog.Content>
        </Dialog.Root>
      </div>
      <Toast.Viewport aria-label="Toast news">
        <Toasts />
      </Toast.Viewport>
    </Toast.Provider>
  );
}
