import { act, cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { Avatar } from ".";

// jsdom loads no picture: this one answers by its address, a turn later, as a browser does
class Picture {
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  complete = false;
  set src(address: string) {
    setTimeout(() => (address === "broken" ? this.onerror?.() : this.onload?.()));
  }
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const part = (name: string) => document.querySelector<HTMLElement>(`[data-part="avatar-${name}"]`);
const settle = () => act(() => new Promise((done) => setTimeout(done)));

test("the core alone names its parts, and the fallback makes way for the picture", async () => {
  vi.stubGlobal("Image", Picture);
  const ref = createRef<HTMLSpanElement>();
  const seen: string[] = [];
  render(
    <Avatar.Root ref={ref}>
      <Avatar.Image src="face" alt="Mira Stone" onLoadingStatusChange={(status) => seen.push(status)} />
      <Avatar.Fallback>MS</Avatar.Fallback>
    </Avatar.Root>,
  );
  expect(ref.current).toBe(part("root"));
  expect(part("fallback")?.textContent).toBe("MS");
  expect(part("image")).toBeNull();

  await settle();
  expect(screen.getByRole("img", { name: "Mira Stone" })).toBe(part("image"));
  expect(part("fallback")).toBeNull();
  expect(seen).toEqual(["loading", "loaded"]);
});

test("a picture that fails leaves the fallback, which answers to its name", async () => {
  vi.stubGlobal("Image", Picture);
  render(
    <Avatar.Root>
      <Avatar.Image src="broken" alt="Mira Stone" />
      <Avatar.Fallback aria-label="Mira Stone">MS</Avatar.Fallback>
    </Avatar.Root>,
  );
  await settle();
  expect(part("image")).toBeNull();
  expect(screen.getByRole("img", { name: "Mira Stone" })).toBe(part("fallback"));
});

test("a fallback is a picture only when it is named, and the app can say otherwise", () => {
  render(
    <>
      <span id="who">Ode Fell</span>
      <Avatar.Root>
        <Avatar.Fallback>plain</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Fallback aria-labelledby="who">OF</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Fallback aria-label="Juno Vale" role="status">
          JV
        </Avatar.Fallback>
      </Avatar.Root>
    </>,
  );
  expect(screen.getByText("plain").hasAttribute("role")).toBe(false);
  expect(screen.getByRole("img", { name: "Ode Fell" }).textContent).toBe("OF");
  expect(screen.getByRole("status", { name: "Juno Vale" })).toBeTruthy();
});

test("a delayed fallback waits", async () => {
  vi.useFakeTimers();
  render(
    <Avatar.Root>
      <Avatar.Fallback delay={400}>MS</Avatar.Fallback>
    </Avatar.Root>,
  );
  expect(part("fallback")).toBeNull();
  await act(() => vi.advanceTimersByTimeAsync(400));
  expect(part("fallback")).not.toBeNull();
});
