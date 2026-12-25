import { useState } from "react";
import { Code } from "./Code";

const accents: [name: string, value: string | null][] = [
  ["Cobalt", null],
  ["Ink", "light-dark(#0a0a0c, #f2f2f4)"],
  ["Tide", "light-dark(#0b6e66, #67e8cf)"],
  ["Coral", "light-dark(#b42362, #ff9fcb)"],
  ["Amber", "light-dark(#8f4f06, #ffd08a)"],
];
// kept outside, so that a theme follows you from page to page
const chosen = { accent: "Cobalt", radius: 8, duration: 120 };

/** Retunes every component on the site through the same variables an app would set. */
export function Tokens() {
  const [theme, setTheme] = useState(chosen);
  const update = (next: Partial<typeof chosen>) => {
    Object.assign(chosen, next);
    setTheme({ ...chosen });
    const style = document.documentElement.style;
    const accent = accents.find(([name]) => name === chosen.accent)?.[1];
    if (accent) style.setProperty("--ui-accent", accent);
    else style.removeProperty("--ui-accent");
    style.setProperty("--ui-radius", `${chosen.radius}px`);
    style.setProperty("--ui-duration", `${chosen.duration}ms`);
  };
  const accent = accents.find(([name]) => name === theme.accent)?.[1];

  return (
    <div className="tokens">
      <fieldset>
        <legend>Accent</legend>
        {accents.map(([name, value]) => (
          <label key={name} className="swatch">
            <input
              type="radio"
              name="accent"
              checked={theme.accent === name}
              onChange={() => update({ accent: name })}
            />
            <span style={{ background: value ?? "var(--beam)" }} />
            {name}
          </label>
        ))}
      </fieldset>
      <label className="range">
        Radius, {theme.radius}px
        <input
          type="range"
          min={0}
          max={22}
          value={theme.radius}
          onChange={(e) => update({ radius: +e.target.value })}
        />
      </label>
      <label className="range">
        Duration, {theme.duration}ms
        <input
          type="range"
          min={0}
          max={600}
          step={20}
          value={theme.duration}
          onChange={(e) => update({ duration: +e.target.value })}
        />
      </label>
      <Code label="Code for this theme" lang="css">
        {[
          ":root {",
          accent && `  --ui-accent: ${accent};`,
          `  --ui-radius: ${theme.radius}px;`,
          `  --ui-duration: ${theme.duration}ms;`,
          "}",
        ]
          .filter(Boolean)
          .join("\n")}
      </Code>
    </div>
  );
}
