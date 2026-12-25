import { Button } from "../../../button";

// the looks are attributes you write: button.css knows these, and your own CSS can add more
export default function Looks() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem" }}>
      <Button data-variant="primary">Publish</Button>
      <Button>Preview</Button>
      <Button data-variant="quiet">Not now</Button>
      <Button data-variant="danger">Delete project</Button>
    </div>
  );
}
