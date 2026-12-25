// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Toast } from ".";

test("renders on a server: the app, and nothing of the toasts", () => {
  const html = renderToString(
    <Toast.Provider>
      <p>The app</p>
      <Toast.Viewport />
    </Toast.Provider>,
  );
  expect(html).toContain("The app");
  expect(html).not.toContain("toast-viewport");
});
