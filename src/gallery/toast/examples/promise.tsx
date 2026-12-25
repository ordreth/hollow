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

const send = (works: boolean) =>
  new Promise<string>((resolve, reject) => {
    setTimeout(() => (works ? resolve("report.pdf") : reject(new Error("The line dropped."))), 1500);
  });

function Upload() {
  const { promise } = Toast.useToastManager();
  const upload = (works: boolean) =>
    promise(send(works), {
      // while it is loading it does not leave by itself
      loading: { title: "Uploading…" },
      success: (file) => ({ title: "Uploaded", description: `${file} is in the shared folder.` }),
      error: (error: Error) => ({ title: "Not uploaded", description: error.message }),
    }).catch(() => {});
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      <button type="button" onClick={() => upload(true)}>
        Upload the report
      </button>
      <button type="button" onClick={() => upload(false)}>
        Upload and fail
      </button>
    </div>
  );
}

export default function Report() {
  return (
    <Toast.Provider>
      <Upload />
      <Toast.Viewport aria-label="Upload news">
        <Toasts />
      </Toast.Viewport>
    </Toast.Provider>
  );
}
