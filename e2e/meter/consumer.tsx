import { Meter, type RootProps } from "@ordreth/hollow/meter";
import { useState } from "react";

const long = "with_a_very_long_name_that_does_not_fit_on_any_narrow_screen_at_all";
const rows = Array.from({ length: 200 }, (_, index) => `Meter number ${index}`);

function One({ name, fill, ...props }: RootProps & { name: string; fill?: string }) {
  return (
    <Meter.Root {...props}>
      <Meter.Label>{name}</Meter.Label>
      <Meter.Value />
      <Meter.Track>
        <Meter.Indicator className={fill} />
      </Meter.Track>
    </Meter.Root>
  );
}

export default function MeterPart() {
  const [level, setLevel] = useState(20);
  const [many, setMany] = useState(false);
  return (
    <>
      <One name="Meter plain" value={40} />
      {/* in a row that does not stretch it, and with nothing written: it still has a width */}
      <div className="flex">
        <Meter.Root value={40} aria-label="Meter unsized">
          <Meter.Track>
            <Meter.Indicator />
          </Meter.Track>
        </Meter.Root>
      </div>
      {/* the app's own classes have to win over the surface */}
      <One name="Meter restyled" value={40} fill="rounded-none" />
      <One name={`Meter ${long}`} value={40} />
      <div dir="rtl">
        <One name="Meter mirrored" value={40} />
      </div>
      <One name="Meter moving" value={level} />
      <button type="button" onClick={() => setLevel(level + 10)}>
        Meter more
      </button>
      <button type="button" onClick={() => setMany(!many)}>
        Meter two hundred
      </button>
      {many && rows.map((row) => <One key={row} name={row} value={50} />)}
    </>
  );
}
