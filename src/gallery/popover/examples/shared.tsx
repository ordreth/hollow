import { Popover } from "../../../popover";
import { springPopup } from "../../../popover/motion";

const crew = [
  { name: "Marlowe", role: "Skipper", note: "Reads the sky before the forecast." },
  {
    name: "Ines",
    role: "Navigator",
    note: "Keeps a paper chart, and is right to: it has never once run out of battery halfway across.",
  },
  { name: "Tove", role: "Cook", note: "Soup at four." },
];

// what joins triggers to a popover that is not around them
const card = Popover.createHandle<(typeof crew)[number]>();
const round = { width: "3rem", height: "3rem", borderRadius: "50%", fontWeight: 700 };

export default function Crew() {
  return (
    <>
      <div style={{ display: "flex", gap: "0.75rem" }}>
        {crew.map((hand) => (
          <Popover.Trigger key={hand.name} handle={card} payload={hand} aria-label={`About ${hand.name}`} style={round}>
            {hand.name[0]}
          </Popover.Trigger>
        ))}
      </div>
      <Popover.Root handle={card}>
        {({ payload }) => (
          <Popover.Content sideOffset={10} render={springPopup}>
            <Popover.Arrow />
            <Popover.Viewport>
              {payload && (
                <>
                  <Popover.Title>
                    {payload.name}, {payload.role.toLowerCase()}
                  </Popover.Title>
                  <Popover.Description>{payload.note}</Popover.Description>
                </>
              )}
            </Popover.Viewport>
          </Popover.Content>
        )}
      </Popover.Root>
    </>
  );
}
