import { useEffect, useRef } from "react";
import { reducedMotion } from "../router";

// Hollow letters that swell towards the cursor, and fill with colour only where it is.
export function Wordmark({ text }: { text: string }) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const word = root.current;
    if (!word || reducedMotion()) return;
    const letters = word.querySelectorAll<HTMLElement>("[data-letter]");
    const swell = Array.from({ length: text.length }, () => 0);
    const pointer = { x: -1e4, y: -1e4 };
    // one sweep across the word on arrival; after that only the cursor moves it
    let sweep: number | null = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      frame = 0;
      const whole = word.getBoundingClientRect();
      if (sweep !== null) {
        const passed = (now - sweep) / 1600;
        pointer.x = whole.x + whole.width * passed;
        pointer.y = whole.y + whole.height / 2;
        if (passed > 1) {
          sweep = null;
          pointer.x = -1e4;
        }
      }
      // every box is read before any letter is written, so the page is laid out once a frame
      const boxes = swell.map((_, index) => letters[index]?.getBoundingClientRect());
      let moving = sweep !== null;
      for (const [index, value] of swell.entries()) {
        const box = boxes[index];
        if (!box) continue;
        const distance = Math.hypot(pointer.x - box.x - box.width / 2, pointer.y - box.y - box.height / 2);
        const goal = Math.max(0, 1 - distance / (box.height * 1.1));
        if (Math.abs(goal - value) < 0.005) continue;
        moving = true;
        const next = value + (goal - value) * 0.14;
        swell[index] = next;
        const settings = `"wdth" ${Math.round(78 + next * 62)}, "wght" ${Math.round(700 + next * 200)}`;
        for (const copy of [index, index + text.length]) {
          const letter = letters[copy];
          if (letter) letter.style.fontVariationSettings = settings;
        }
      }
      if (moving) wake();
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      sweep = null;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      const box = word.getBoundingClientRect();
      word.style.setProperty("--mx", `${event.clientX - box.x}px`);
      word.style.setProperty("--my", `${event.clientY - box.y}px`);
      wake();
    };
    wake();
    addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
    };
  }, [text]);

  const letters = [...text].map((letter, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the letters of one word never move
    <span key={index} data-letter="">
      {letter}
    </span>
  ));

  return (
    <h1 ref={root} className="wordmark" aria-label={text}>
      <span className="wordmark-outline" aria-hidden="true">
        {letters}
      </span>
      <span className="wordmark-fill" aria-hidden="true">
        {letters}
      </span>
    </h1>
  );
}
