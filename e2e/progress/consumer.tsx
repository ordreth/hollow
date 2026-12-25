import { Progress, type RootProps } from "@ordreth/hollow/progress";
import { useState } from "react";

const long = "with_a_very_long_name_that_does_not_fit_on_any_narrow_screen_at_all";
const rows = Array.from({ length: 200 }, (_, index) => `Progress number ${index}`);

function One({ name, fill, ...props }: RootProps & { name: string; fill?: string }) {
  return (
    <Progress.Root {...props}>
      <Progress.Label>{name}</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator className={fill} />
      </Progress.Track>
    </Progress.Root>
  );
}

export default function ProgressPart() {
  const [done, setDone] = useState(20);
  const [many, setMany] = useState(false);
  return (
    <>
      <One name="Progress plain" value={40} />
      {/* in a row that does not stretch it, and with nothing written: it still has a width */}
      <div className="flex">
        <Progress.Root value={40} aria-label="Progress unsized">
          <Progress.Track>
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
      </div>
      <One name="Progress unknown" value={null} />
      {/* the app's own classes have to win over the surface */}
      <One name="Progress restyled" value={40} fill="rounded-none" />
      <One name={`Progress ${long}`} value={40} />
      <div dir="rtl">
        <One name="Progress mirrored" value={40} />
      </div>
      <One name="Progress moving" value={done} />
      <button type="button" onClick={() => setDone(done + 10)}>
        Progress more
      </button>
      <button type="button" onClick={() => setMany(!many)}>
        Progress two hundred
      </button>
      {many && rows.map((row) => <One key={row} name={row} value={50} />)}
    </>
  );
}
