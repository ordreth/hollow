import { Separator } from "@ordreth/hollow/separator";
import { useState } from "react";

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        Separator add many
      </button>
      {many &&
        Array.from({ length: 500 }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the rows never move
          <Separator key={index} aria-label={`Separator row ${index}`} />
        ))}
    </>
  );
}

export default function SeparatorPart() {
  return (
    <>
      <div className="w-64">
        <Separator aria-label="Separator lying" />
        <Separator aria-label="Separator restyled" className="my-2 border-dashed" />
        <Separator aria-label="Separator ruled" render={<hr />} />
      </div>
      <div className="flex h-12 items-center gap-2">
        <span>Separator left</span>
        <Separator aria-label="Separator upright" orientation="vertical" />
        <span>Separator right</span>
      </div>
      <p>
        Separator before <Separator aria-label="Separator in text" orientation="vertical" /> after
      </p>
      <Many />
    </>
  );
}
