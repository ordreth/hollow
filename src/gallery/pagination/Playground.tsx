import { DirectionProvider } from "@base-ui/react/direction-provider";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Pagination, pageRange } from "../../pagination";
import { NextIcon, PreviousIcon } from "../../pagination/icons";
import { Code } from "../ui/Code";
import { Choice, Toggle as Flag } from "../ui/Controls";

const elements = ["buttons", "links"] as const;
const besides = ["0", "1", "2"] as const;

export function Playground() {
  const [[page, way], setAt] = useState<[number, number]>([8, 1]);
  const [count, setCount] = useState(24);
  const [siblings, setSiblings] = useState<(typeof besides)[number]>("1");
  const [element, setElement] = useState<(typeof elements)[number]>("buttons");
  const [on, setOn] = useState({ surface: true, chevrons: true, rtl: false });
  const still = useReducedMotion();
  const flip = (key: keyof typeof on) => (next: boolean) => setOn({ ...on, [key]: next });

  const current = Math.min(page, count);
  const range = pageRange(current, count, Number(siblings));
  const turn = (next: number) => setAt([next, next < current ? -1 : 1]);
  const links = element === "links";
  // takes the surface off these only: gallery.css reverts whatever carries it
  const bare = on.surface ? {} : { "data-bare": true };

  // a plain function, not a component: the control stays the same one from page to page, and keeps the focus
  const control = (
    target: number,
    props: { current?: boolean; disabled?: boolean; "aria-label": string },
    sign?: -1 | 1,
  ) => {
    const all = {
      ...bare,
      ...props,
      leading: sign === -1 && on.chevrons ? <PreviousIcon /> : undefined,
      icon: sign === 1 && on.chevrons ? <NextIcon /> : undefined,
      children: sign === undefined ? target : on.chevrons ? undefined : sign < 0 ? "Previous" : "Next",
    };
    return links ? (
      <Pagination.Link
        {...all}
        href="#/pagination"
        onClick={(event) => {
          event.preventDefault();
          turn(target);
        }}
      />
    ) : (
      <Pagination.Button {...all} onClick={() => turn(target)} />
    );
  };

  const part = links ? "Link" : "Button";
  const address = (to: string) => (links ? `href={\`?page=\${${to}}\`}` : `onClick={() => setPage(${to})}`);
  const code = [
    on.rtl && 'import { DirectionProvider } from "@base-ui/react/direction-provider";',
    'import { Pagination, pageRange } from "@ordreth/hollow/pagination";',
    on.chevrons && 'import { NextIcon, PreviousIcon } from "@ordreth/hollow/pagination/icons";',
    on.surface && 'import "@ordreth/hollow/pagination/pagination.css";',
    "",
    on.rtl && '<DirectionProvider direction="rtl">',
    "<Pagination.Root>",
    "  <Pagination.List>",
    "    <Pagination.Item>",
    `      <Pagination.${part} aria-label="Previous page" disabled={page === 1} ${address("page - 1")}`,
    on.chevrons ? "        leading={<PreviousIcon />} />" : `      >Previous</Pagination.${part}>`,
    "    </Pagination.Item>",
    `    {pageRange(page, ${count}${siblings === "1" ? "" : `, ${siblings}`}).map((item) => (`,
    "      <Pagination.Item key={item}>",
    '        {typeof item === "number" ? (',
    `          <Pagination.${part} current={item === page} aria-label={\`Page \${item}\`} ${address("item")}>`,
    "            {item}",
    `          </Pagination.${part}>`,
    "        ) : (",
    "          <Pagination.Ellipsis />",
    "        )}",
    "      </Pagination.Item>",
    "    ))}",
    "    <Pagination.Item>",
    `      <Pagination.${part} aria-label="Next page" disabled={page === ${count}} ${address("page + 1")}`,
    on.chevrons ? "        icon={<NextIcon />} />" : `      >Next</Pagination.${part}>`,
    "    </Pagination.Item>",
    "  </Pagination.List>",
    "</Pagination.Root>",
    on.rtl && "</DirectionProvider>",
  ];

  return (
    <div className="playground">
      <div className="stage pagination-stage">
        <DirectionProvider direction={on.rtl ? "rtl" : "ltr"}>
          <div className="pagination-scene" dir={on.rtl ? "rtl" : "ltr"}>
            <div className="pagination-numeral" aria-hidden="true">
              <AnimatePresence initial={false}>
                <motion.span
                  key={current}
                  initial={{ x: still ? 0 : `${way * (on.rtl ? -100 : 100)}%`, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: still ? 0 : `${way * (on.rtl ? 100 : -100)}%`, opacity: 0 }}
                  transition={still ? { duration: 0 } : { type: "spring", duration: 0.5, bounce: 0.2 }}
                >
                  {current}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="pagination-map" aria-hidden="true">
              {Array.from({ length: count }, (_, index) => index + 1).map((each) => (
                <i
                  key={each}
                  data-shown={range.includes(each) || undefined}
                  data-current={each === current || undefined}
                />
              ))}
            </div>
            <Pagination.Root {...bare} aria-label="Pagination">
              <Pagination.List {...bare}>
                <Pagination.Item {...bare}>
                  {control(current - 1, { "aria-label": "Previous page", disabled: current === 1 }, -1)}
                </Pagination.Item>
                {range.map((item) => (
                  <Pagination.Item {...bare} key={item}>
                    {typeof item === "number" ? (
                      control(item, { "aria-label": `Page ${item}`, current: item === current })
                    ) : (
                      <Pagination.Ellipsis {...bare} />
                    )}
                  </Pagination.Item>
                ))}
                <Pagination.Item {...bare}>
                  {control(current + 1, { "aria-label": "Next page", disabled: current === count }, 1)}
                </Pagination.Item>
              </Pagination.List>
            </Pagination.Root>
            <output>
              Page {current} of {count}
            </output>
          </div>
        </DirectionProvider>
      </div>
      <div className="console">
        <label className="range">
          Pages: {count}
          <input type="range" min={1} max={60} value={count} onChange={(event) => setCount(+event.target.value)} />
        </label>
        <Choice label="Siblings" value={siblings} options={besides} onChange={setSiblings} />
        <Choice label="Controls" value={element} options={elements} onChange={setElement} />
        <fieldset>
          <legend>Layers and states</legend>
          <Flag label="Surface" on={on.surface} onChange={flip("surface")} />
          <Flag label="Chevrons" on={on.chevrons} onChange={flip("chevrons")} />
          <Flag label="Right to left" on={on.rtl} onChange={flip("rtl")} />
        </fieldset>
      </div>
      <Code label="Code for the playground">{code.filter((line) => line !== false).join("\n")}</Code>
    </div>
  );
}
