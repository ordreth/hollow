import { Collapsible } from "../../../collapsible";
import { ChevronIcon } from "../../../collapsible/icons";
import "../../../collapsible/collapsible.css";

export default function TripLog() {
  return (
    <Collapsible.Root className="collapsible-log">
      <p>Saturday: reached the second chamber.</p>
      <Collapsible.Trigger icon={<ChevronIcon />}>Older entries</Collapsible.Trigger>
      <Collapsible.Content>
        <p>Friday: rigged the pitch.</p>
        <p>Thursday: found the way in, behind the holly.</p>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
