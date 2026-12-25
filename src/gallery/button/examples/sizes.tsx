import { Button } from "../../../button";

export default function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
      <Button data-size="small">Small</Button>
      <Button>Medium</Button>
      <Button data-size="large">Large</Button>
    </div>
  );
}
