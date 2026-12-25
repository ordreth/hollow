import { Accordion } from "../../../accordion";
import "../../../accordion/accordion.css";

export default function States() {
  return (
    <>
      <Accordion.Root>
        <Accordion.Item>
          <Accordion.Header>
            <Accordion.Trigger>Open to all</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>Anyone with a helmet.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item disabled>
          <Accordion.Header>
            <Accordion.Trigger>Flooded until spring</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>Nothing to read yet.</Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
      {/* a disabled root keeps what is open as it is */}
      <Accordion.Root disabled defaultValue={["bats"]}>
        <Accordion.Item value="bats">
          <Accordion.Header>
            <Accordion.Trigger>Bats asleep</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>The whole gallery is shut from November.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="permits">
          <Accordion.Header>
            <Accordion.Trigger>Winter permits</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>None are given.</Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </>
  );
}
