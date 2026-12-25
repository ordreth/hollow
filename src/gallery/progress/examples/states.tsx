import { Progress, type RootProps } from "../../../progress";

function Bar({ name, ...props }: RootProps & { name: string }) {
  return (
    <Progress.Root style={{ width: "14rem" }} {...props}>
      <Progress.Label>{name}</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}

export default function States() {
  return (
    <>
      <Bar name="Not started" value={0} />
      <Bar name="Finished" value={100} />
      <Bar name="Not known" value={null} />
      {/* with no Label it needs a name of its own */}
      <Progress.Root style={{ width: "14rem" }} value={60} aria-label="Without a label">
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <div dir="rtl" lang="ar">
        <Bar name="التنزيل" value={30} locale="ar-EG" />
      </div>
    </>
  );
}
