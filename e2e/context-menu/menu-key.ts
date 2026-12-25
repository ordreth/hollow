import type { Locator } from "@playwright/test";

/**
 * Asks for the menu of what has the focus. Only Chromium turns a scripted Shift+F10 or menu key into the
 * `contextmenu` event a real keyboard sends; for the others the event itself is sent, at the middle of the area.
 */
export async function menuKey(target: Locator, key = "Shift+F10"): Promise<void> {
  if (target.page().context().browser()?.browserType().name() === "chromium") {
    await target.press(key);
    return;
  }
  await target.focus();
  await target.evaluate((element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    const at = { clientX: x + width / 2, clientY: y + height / 2, button: -1, bubbles: true, cancelable: true };
    element.dispatchEvent(new MouseEvent("contextmenu", at));
  });
}
