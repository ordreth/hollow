import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Checkbox } from "../../checkbox";
import { CheckIcon } from "../../checkbox/icons";
import { Table } from "../../table";
import { Code } from "../ui/Code";
import { Toggle } from "../ui/Controls";

const shafts = [
  { name: "Echo", depth: 412 },
  { name: "Cistern", depth: 58 },
  { name: "River", depth: 230 },
  { name: "Bellows", depth: 655 },
  { name: "Chimney", depth: 140 },
];
const columns = [
  ["name", "Shaft"],
  ["depth", "Metres down"],
] as const;
type Column = (typeof columns)[number][0];

export function Playground() {
  const still = useReducedMotion();
  const [sort, setSort] = useState<{ by: Column; down: boolean } | null>({ by: "depth", down: true });
  const [chosen, setChosen] = useState<string[]>(["River"]);
  const [on, setOn] = useState({
    surface: true,
    caption: true,
    sorting: true,
    selection: true,
    low: false,
    empty: false,
    rtl: false,
  });
  const toggle = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });
  // takes the surface off this table only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  const rows = on.empty
    ? []
    : !on.sorting || !sort
      ? shafts
      : shafts.toSorted((a, b) => (a[sort.by] > b[sort.by] ? 1 : -1) * (sort.down ? -1 : 1));
  const span = on.selection ? 3 : 2;
  const pick = (name: string, checked: boolean) =>
    setChosen(checked ? [...chosen, name] : chosen.filter((other) => other !== name));

  const code = [
    'import { Table } from "@ordreth/hollow/table";',
    on.surface && 'import "@ordreth/hollow/table/table.css";',
    "",
    on.rtl && '<div dir="rtl">',
    "<Table.Scroller",
    on.caption ? '  aria-labelledby="shafts"' : '  aria-label="Shafts"',
    on.low && "  style={{ maxHeight: 180 }}",
    ">",
    on.caption ? "  <Table.Root>" : '  <Table.Root aria-label="Shafts">',
    on.caption && '    <Table.Caption id="shafts">Shafts</Table.Caption>',
    "    <Table.Head>",
    "      <Table.Row>",
    on.selection && "        <Table.ColumnHeader>Taken</Table.ColumnHeader>",
    on.sorting && sort && `        {/* sorted by ${sort.by} */}`,
    on.sorting
      ? `        <Table.ColumnHeader aria-sort={order}>\n          <Table.SortButton onClick={sort}>Shaft</Table.SortButton>\n        </Table.ColumnHeader>`
      : "        <Table.ColumnHeader>Shaft</Table.ColumnHeader>",
    "        <Table.ColumnHeader data-numeric>Metres down</Table.ColumnHeader>",
    "      </Table.Row>",
    "    </Table.Head>",
    "    <Table.Body>",
    ...(on.empty
      ? [
          "      <Table.Row>",
          `        <Table.Empty colSpan={${span}}>No shafts yet.</Table.Empty>`,
          "      </Table.Row>",
        ]
      : [
          "      {rows.map((shaft) => (",
          on.selection
            ? "        <Table.Row key={shaft.name} selected={taken(shaft)}>"
            : "        <Table.Row key={shaft.name}>",
          on.selection && "          <Table.Cell>{checkbox(shaft)}</Table.Cell>",
          "          <Table.RowHeader>{shaft.name}</Table.RowHeader>",
          "          <Table.Cell data-numeric>{shaft.depth}</Table.Cell>",
          "        </Table.Row>",
          "      ))}",
        ]),
    "    </Table.Body>",
    "  </Table.Root>",
    "</Table.Scroller>",
    on.rtl && "</div>",
  ].filter((line) => line !== false && line !== null);

  return (
    <div className="playground">
      <div className="stage table-stage">
        <div className="table-shafts" aria-hidden="true" dir={on.rtl ? "rtl" : "ltr"}>
          {rows.map((shaft) => (
            <motion.span
              key={shaft.name}
              layout={still ? false : "position"}
              transition={{ type: "spring", duration: 0.6, bounce: 0.25 }}
              data-on={(on.selection && chosen.includes(shaft.name)) || undefined}
              style={{ height: `${shaft.depth / 7}%` }}
            />
          ))}
        </div>
        <div dir={on.rtl ? "rtl" : "ltr"}>
          <Table.Scroller
            {...bare}
            aria-labelledby={on.caption ? "playground-shafts" : undefined}
            aria-label={on.caption ? undefined : "Shafts"}
            style={on.low ? { maxHeight: 180 } : undefined}
          >
            <Table.Root {...bare} aria-label={on.caption ? undefined : "Shafts"}>
              {on.caption && (
                <Table.Caption {...bare} id="playground-shafts">
                  Shafts
                </Table.Caption>
              )}
              <Table.Head {...bare}>
                <Table.Row {...bare}>
                  {on.selection && (
                    <Table.ColumnHeader {...bare} style={{ width: "1%" }}>
                      Taken
                    </Table.ColumnHeader>
                  )}
                  {columns.map(([key, title]) => (
                    <Table.ColumnHeader
                      {...bare}
                      key={key}
                      data-numeric={key === "depth" || undefined}
                      aria-sort={on.sorting && sort?.by === key ? (sort.down ? "descending" : "ascending") : undefined}
                    >
                      {on.sorting ? (
                        // up, down, then as they came
                        <Table.SortButton
                          {...bare}
                          onClick={() =>
                            setSort(
                              sort?.by !== key ? { by: key, down: false } : sort.down ? null : { by: key, down: true },
                            )
                          }
                        >
                          {title}
                        </Table.SortButton>
                      ) : (
                        title
                      )}
                    </Table.ColumnHeader>
                  ))}
                </Table.Row>
              </Table.Head>
              <Table.Body {...bare}>
                {rows.map((shaft) => (
                  <Table.Row {...bare} key={shaft.name} selected={on.selection && chosen.includes(shaft.name)}>
                    {on.selection && (
                      <Table.Cell {...bare}>
                        <Checkbox.Root
                          aria-label={`Take shaft ${shaft.name}`}
                          checked={chosen.includes(shaft.name)}
                          onCheckedChange={(checked) => pick(shaft.name, checked)}
                          indicator={<CheckIcon />}
                        />
                      </Table.Cell>
                    )}
                    <Table.RowHeader {...bare}>{shaft.name}</Table.RowHeader>
                    <Table.Cell {...bare} data-numeric>
                      {shaft.depth}
                    </Table.Cell>
                  </Table.Row>
                ))}
                {rows.length === 0 && (
                  <Table.Row {...bare}>
                    <Table.Empty {...bare} colSpan={span}>
                      No shafts yet.
                    </Table.Empty>
                  </Table.Row>
                )}
              </Table.Body>
            </Table.Root>
          </Table.Scroller>
        </div>
      </div>
      <div className="console">
        <fieldset>
          <legend>Layers and states</legend>
          <Toggle label="Surface" on={on.surface} onChange={toggle("surface")} />
          <Toggle label="Caption" on={on.caption} onChange={toggle("caption")} />
          <Toggle label="Sorting" on={on.sorting} onChange={toggle("sorting")} />
          <Toggle label="Selection" on={on.selection} onChange={toggle("selection")} />
          <Toggle label="Short, head stays" on={on.low} onChange={toggle("low")} />
          <Toggle label="No rows" on={on.empty} onChange={toggle("empty")} />
          <Toggle label="Right to left" on={on.rtl} onChange={toggle("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.join("\n")}</Code>
    </div>
  );
}
