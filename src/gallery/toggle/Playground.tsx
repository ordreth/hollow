import { Lightbulb, LightbulbOff } from "lucide-react";
import { useState } from "react";
import { Toggle } from "../../toggle";
import { Code } from "../ui/Code";
import { Toggle as Flag } from "../ui/Controls";

export function Playground() {
  const [on, setOn] = useState({ surface: true, signOnly: false, stuck: false, disabled: false });
  const [lit, setLit] = useState(false);
  const flip = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  // takes the surface off this one only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  const Sign = lit ? Lightbulb : LightbulbOff;

  const code = [
    'import { Toggle } from "@ordreth/hollow/toggle";',
    'import { Lightbulb, LightbulbOff } from "lucide-react";',
    on.surface && 'import "@ordreth/hollow/toggle/toggle.css";',
    "",
    "<Toggle",
    on.signOnly && '  aria-label="Beacon"',
    "  pressed={lit}",
    on.stuck ? "  onPressedChange={(next, details) => details.cancel()}" : "  onPressedChange={setLit}",
    on.disabled && "  disabled",
    ">",
    '  {lit ? <Lightbulb aria-hidden="true" /> : <LightbulbOff aria-hidden="true" />}',
    !on.signOnly && "  Beacon",
    "</Toggle>",
  ];

  return (
    <div className="playground">
      <div className="stage toggle-stage" data-lit={lit || undefined}>
        <div className="toggle-scene">
          <div className="toggle-beacon" aria-hidden="true" />
          <Toggle
            {...bare}
            aria-label={on.signOnly ? "Beacon" : undefined}
            pressed={lit}
            onPressedChange={(next, details) => (on.stuck ? details.cancel() : setLit(next))}
            disabled={on.disabled}
          >
            <Sign aria-hidden="true" />
            {!on.signOnly && "Beacon"}
          </Toggle>
          {/* what the button carries */}
          <ul className="toggle-lamps" aria-hidden="true">
            {Object.entries({ pressed: lit, disabled: on.disabled }).map(([name, shown]) => (
              <li key={name} data-on={shown || undefined}>
                data-{name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="console">
        <fieldset>
          <legend>Layers and states</legend>
          <Flag label="Surface" on={on.surface} onChange={flip("surface")} />
          <Flag label="Sign only" on={on.signOnly} onChange={flip("signOnly")} />
          <Flag label="Call off changes" on={on.stuck} onChange={flip("stuck")} />
          <Flag label="Disabled" on={on.disabled} onChange={flip("disabled")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
