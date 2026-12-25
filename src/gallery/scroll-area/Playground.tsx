import { DirectionProvider } from "@base-ui/react/direction-provider";
import { useState } from "react";
import { ScrollArea } from "../../scroll-area";
import { Code } from "../ui/Code";
import { Toggle } from "../ui/Controls";

const names = ["anchor", "bowline", "capstan", "davit", "fairlead", "gunwale", "halyard", "keelson"];

export function Playground() {
  const [on, setOn] = useState({
    surface: true,
    vertical: true,
    horizontal: true,
    corner: true,
    keep: false,
    long: true,
    wide: true,
    rtl: false,
  });
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });

  const lines = on.long ? [...names, ...names, ...names] : names.slice(0, 3);
  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };
  // without the stylesheet nothing tells the viewport to stop where the root does
  const fill = on.surface ? undefined : { height: "100%" };
  const keep = on.keep ? " keepMounted" : "";
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { ScrollArea } from "@ordreth/hollow/scroll-area";',
    on.surface && 'import "@ordreth/hollow/scroll-area/scroll-area.css";',
    "",
    on.rtl && '<DirectionProvider direction="rtl">',
    "<ScrollArea.Root style={{ height: 288 }}>",
    `  <ScrollArea.Viewport role="region" aria-label="Rigging"${on.surface ? "" : ' style={{ height: "100%" }}'}>`,
    "    <ScrollArea.Content>{rigging}</ScrollArea.Content>",
    "  </ScrollArea.Viewport>",
    on.vertical && `  <ScrollArea.Scrollbar${keep}>`,
    on.vertical && "    <ScrollArea.Thumb />",
    on.vertical && "  </ScrollArea.Scrollbar>",
    on.horizontal && `  <ScrollArea.Scrollbar orientation="horizontal"${keep}>`,
    on.horizontal && "    <ScrollArea.Thumb />",
    on.horizontal && "  </ScrollArea.Scrollbar>",
    on.corner && "  <ScrollArea.Corner />",
    "</ScrollArea.Root>",
    on.rtl && "</DirectionProvider>",
  ];

  return (
    <div className="playground">
      <div className="stage">
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          {/* the key: Base UI measures again when something resizes, and turning the text round only moves it */}
          <ScrollArea.Root key={String(on.rtl)} {...bare} className="log-box" dir={on.rtl ? "rtl" : "ltr"}>
            <ScrollArea.Viewport {...bare} style={fill} role="region" aria-label="Rigging">
              <ScrollArea.Content {...bare}>
                <ul className="log-lines">
                  {lines.map((name, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: the same names come round again
                    <li key={index}>
                      <bdi>
                        {index + 1}. {name}
                        {on.wide && `, made fast to the ${names[(index + 3) % names.length]} with a round turn`}
                      </bdi>
                    </li>
                  ))}
                </ul>
              </ScrollArea.Content>
            </ScrollArea.Viewport>
            {on.vertical && (
              <ScrollArea.Scrollbar {...bare} keepMounted={on.keep}>
                <ScrollArea.Thumb {...bare} />
              </ScrollArea.Scrollbar>
            )}
            {on.horizontal && (
              <ScrollArea.Scrollbar {...bare} orientation="horizontal" keepMounted={on.keep}>
                <ScrollArea.Thumb {...bare} />
              </ScrollArea.Scrollbar>
            )}
            {on.corner && <ScrollArea.Corner {...bare} />}
          </ScrollArea.Root>
        </DirectionProvider>
      </div>
      <div className="console">
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Vertical bar" on={on.vertical} onChange={toggle("vertical")} />
          <Toggle label="Horizontal bar" on={on.horizontal} onChange={toggle("horizontal")} />
          <Toggle label="Corner" on={on.corner} onChange={toggle("corner")} />
          <Toggle label="Keep bars mounted" on={on.keep} onChange={toggle("keep")} />
          <Toggle label="Many lines" on={on.long} onChange={toggle("long")} />
          <Toggle label="Long lines" on={on.wide} onChange={toggle("wide")} />
          <Toggle label="Right to left" on={on.rtl} onChange={toggle("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
