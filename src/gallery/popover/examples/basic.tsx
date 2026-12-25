import { Popover } from "../../../popover";
import "../../../popover/popover.css";
import { CloseIcon } from "../../../popover/icons";

const tides = [
  ["High water", "04:12", "2.6 m"],
  ["Low water", "10:31", "0.4 m"],
  ["High water", "16:40", "2.4 m"],
];

export default function Tides() {
  return (
    <Popover.Root>
      <Popover.Trigger>Tide times</Popover.Trigger>
      <Popover.Content>
        <Popover.Arrow />
        <Popover.Title>Today at the harbour</Popover.Title>
        <Popover.Description>Heights above the low mark.</Popover.Description>
        <table style={{ width: "100%", fontVariantNumeric: "tabular-nums" }}>
          <tbody>
            {tides.map(([name, time, height]) => (
              <tr key={time}>
                <td style={{ padding: "0.2rem 1rem 0.2rem 0", border: 0 }}>{name}</td>
                <td style={{ padding: "0.2rem 1rem 0.2rem 0", border: 0 }}>{time}</td>
                <td style={{ padding: "0.2rem 0", border: 0 }}>{height}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Popover.Close aria-label="Close the tide times" icon={<CloseIcon />} />
      </Popover.Content>
    </Popover.Root>
  );
}
