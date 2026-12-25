import { Button } from "../../../button";
import "../../../button/button.css";
import { Collapsible } from "../../../collapsible";
import { ChevronIcon } from "../../../collapsible/icons";
import "../../../collapsible/collapsible.css";

export default function Coordinates() {
  return (
    <Collapsible.Root className="collapsible-log">
      <Collapsible.Trigger render={<Button data-variant="primary" />} icon={<ChevronIcon />}>
        Where is it?
      </Collapsible.Trigger>
      <Collapsible.Content>
        <p>Up the dry valley, past the lime kiln, left at the second stile.</p>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
