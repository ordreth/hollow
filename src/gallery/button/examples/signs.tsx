import { ArrowRight, Plus, Printer, Star } from "lucide-react";
import { Button } from "../../../button";

export default function Signs() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem" }}>
      <Button leading={<Plus size="1em" />}>New file</Button>
      <Button icon={<ArrowRight size="1em" />}>Read on</Button>
      {/* nothing but a sign, so it is given a name */}
      <Button aria-label="Add to favourites" icon={<Star size="1em" />} />
      <Button aria-label="Print" data-variant="quiet" icon={<Printer size="1em" />} />
    </div>
  );
}
