import { ScrollArea } from "../../../scroll-area";

const ports = ["Aveiro", "Brest", "Cork", "Dover", "Ebeltoft", "Faro", "Gdynia", "Horta", "Ilhéus", "Jersey"];
const months = ["January", "March", "May", "July", "September", "November"];

export default function TideTable() {
  return (
    <ScrollArea.Root className="log-box">
      <ScrollArea.Viewport role="region" aria-label="Highest tides by port">
        <ScrollArea.Content>
          <table className="log-table">
            <thead>
              <tr>
                <th scope="col">Port</th>
                {months.map((month) => (
                  <th scope="col" key={month}>
                    {month}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ports.map((port, row) => (
                <tr key={port}>
                  <th scope="row">{port}</th>
                  {months.map((month, column) => (
                    <td key={month}>{(2 + ((row * 3 + column) % 7) * 0.4).toFixed(1)} m</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}
