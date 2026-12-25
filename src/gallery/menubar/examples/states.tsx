import { Menubar } from "../../../menubar";
import "../../../menubar/menubar.css";

export default function Harbour() {
  return (
    <>
      <Menubar.Root aria-label="Harbour">
        <Menubar.Menu>
          <Menubar.Trigger>Boats</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Cast off</Menubar.Item>
            <Menubar.Item disabled>Refuel</Menubar.Item>
            <Menubar.Item>Come alongside</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu disabled>
          <Menubar.Trigger>Tides</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Tables</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger>Moorings</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Claim a buoy</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
      <Menubar.Root disabled aria-label="Closed harbour">
        <Menubar.Menu>
          <Menubar.Trigger>Dredging</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Schedule</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger>Charts</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Unroll</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
    </>
  );
}
