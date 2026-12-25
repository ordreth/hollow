import { ScrollArea } from "@ordreth/hollow/scroll-area";
import { useState } from "react";

const long = `unbrokenword`.repeat(12);
const lines = Array.from({ length: 30 }, (_, index) => `ScrollArea line ${index}`);
const crowd = Array.from({ length: 5000 }, (_, index) => `ScrollArea no. ${index}`);

function Box({
  name,
  rows,
  thumb,
  size = "h-40 w-64",
}: {
  name: string;
  rows: string[];
  thumb?: string;
  size?: string;
}) {
  return (
    <ScrollArea.Root className={size}>
      <ScrollArea.Viewport role="region" aria-label={name}>
        <ScrollArea.Content>
          {rows.map((row) => (
            <div key={row} className="whitespace-nowrap">
              {row}
            </div>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb className={thumb} />
      </ScrollArea.Scrollbar>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb className={thumb} />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}

export default function ScrollAreaPart() {
  const [many, setMany] = useState(false);
  return (
    <>
      <Box name="ScrollArea plain" rows={lines} />
      <Box name="ScrollArea styled" rows={lines} thumb="rounded-none" />
      <Box name="ScrollArea broad" rows={[long, ...lines]} size="h-40" />
      <button type="button" onClick={() => setMany(!many)}>
        ScrollArea crowd
      </button>
      {many && <Box name="ScrollArea crowded" rows={crowd} />}
    </>
  );
}
