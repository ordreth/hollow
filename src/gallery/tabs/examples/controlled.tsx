import { useState } from "react";
import { Tabs } from "../../../tabs";
import "../../../tabs/tabs.css";

const steps = ["Pack", "Descend", "Return"];
const orders = ["Two lamps each, and spare rope.", "Stay on the rope, call every ledge.", "Count heads at the mouth."];

export default function Expedition() {
  const [step, setStep] = useState("Pack");
  const next = steps[(steps.indexOf(step) + 1) % steps.length] as string;
  return (
    <Tabs.Root className="tabs-demo" value={step} onValueChange={setStep}>
      <Tabs.List aria-label="Expedition">
        {steps.map((name) => (
          <Tabs.Tab key={name} value={name}>
            {name}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
      {steps.map((name, index) => (
        <Tabs.Panel key={name} value={name}>
          {orders[index]}
        </Tabs.Panel>
      ))}
      <button type="button" className="tabs-next" onClick={() => setStep(next)}>
        Go on to {next.toLowerCase()}
      </button>
    </Tabs.Root>
  );
}
