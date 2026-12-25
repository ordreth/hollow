import { Collapsible } from "../../../collapsible";
import "../../../collapsible/collapsible.css";

export default function Glossary() {
  return (
    <Collapsible.Root className="collapsible-log">
      <Collapsible.Trigger>Words for what grows here</Collapsible.Trigger>
      <Collapsible.Content hiddenUntilFound>
        <p>A stalactite hangs from the roof. A stalagmite stands on the floor. A helictite ignores both.</p>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
