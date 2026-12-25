import { useEffect, useState } from "react";
import { Button } from "../../../button";
import "../../../button/button.css";
import { Progress } from "../../../progress";

export default function Upload() {
  const [done, setDone] = useState<number>();
  const running = done !== undefined && done < 100;

  // the clock stands in for the upload
  useEffect(() => {
    if (!running) return;
    const tick = setTimeout(() => setDone(Math.min(100, done + 10)), 200);
    return () => clearTimeout(tick);
  }, [running, done]);

  return (
    <div style={{ display: "grid", justifyItems: "center", gap: "0.75rem", width: "14rem" }}>
      <Progress.Root value={done ?? 0} style={{ width: "100%" }}>
        <Progress.Label>Expedition log</Progress.Label>
        <Progress.Value />
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Button onClick={() => setDone(0)} disabled={running} focusableWhenDisabled>
        Upload the log
      </Button>
      {/* a bar that fills announces nothing: a status says that it is over */}
      <output>{done === 100 ? "The log is uploaded." : ""}</output>
    </div>
  );
}
