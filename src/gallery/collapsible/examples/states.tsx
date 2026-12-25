import { Collapsible } from "../../../collapsible";
import "../../../collapsible/collapsible.css";

export default function States() {
  return (
    <>
      <Collapsible.Root className="collapsible-log" disabled>
        <Collapsible.Trigger>Lower levels, shut</Collapsible.Trigger>
        <Collapsible.Content>
          <p>Nothing to see until the water drops.</p>
        </Collapsible.Content>
      </Collapsible.Root>
      <Collapsible.Root className="collapsible-log" disabled defaultOpen>
        <Collapsible.Trigger>Today's warning, pinned</Collapsible.Trigger>
        <Collapsible.Content>
          <p>Loose rock under the north ledge.</p>
        </Collapsible.Content>
      </Collapsible.Root>
    </>
  );
}
