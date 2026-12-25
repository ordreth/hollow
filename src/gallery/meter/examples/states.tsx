import { Meter, type RootProps } from "../../../meter";

function Gauge({ name, ...props }: RootProps & { name: string }) {
  return (
    <Meter.Root style={{ width: "14rem" }} {...props}>
      <Meter.Label>{name}</Meter.Label>
      <Meter.Value />
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>
  );
}

export default function States() {
  return (
    <>
      <Gauge name="Empty" value={0} />
      <Gauge name="Full" value={100} />
      {/* beyond the range it stops at the end */}
      <Gauge name="Over the top" value={140} />
      {/* with no Label it needs a name of its own */}
      <Meter.Root style={{ width: "14rem" }} value={35} aria-label="Without a label">
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>
      <div dir="rtl" lang="ar">
        <Gauge name="البطارية" value={30} locale="ar-EG" />
      </div>
    </>
  );
}
