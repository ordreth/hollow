import { Table } from "../../../table";

const hours = ["00:00", "03:00", "06:00", "09:00", "12:00", "15:00", "18:00", "21:00"];
const gauges = [
  "Entrance",
  "First sump",
  "Long hall",
  "Cascade",
  "Lower river",
  "Crystal pool",
  "Siphon",
  "East inlet",
  "West inlet",
  "Deep lake",
  "Last squeeze",
  "Resurgence",
];
// invented, and the same on every render
const level = (gauge: number, hour: number) => ((gauge * 37 + hour * 23) % 90) + 10;

// wider and taller than its box: the scroller scrolls both ways, and the head stays
export default function Levels() {
  return (
    <Table.Scroller aria-labelledby="levels-caption" style={{ maxHeight: "18rem", width: "100%" }}>
      <Table.Root style={{ minWidth: "48rem" }}>
        <Table.Caption id="levels-caption">Water today, cm</Table.Caption>
        <Table.Head>
          <Table.Row>
            <Table.ColumnHeader>Gauge</Table.ColumnHeader>
            {hours.map((hour) => (
              <Table.ColumnHeader key={hour} data-numeric>
                {hour}
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {gauges.map((gauge, row) => (
            <Table.Row key={gauge}>
              <Table.RowHeader>{gauge}</Table.RowHeader>
              {hours.map((hour, column) => (
                <Table.Cell key={hour} data-numeric>
                  {level(row, column)}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.Scroller>
  );
}
