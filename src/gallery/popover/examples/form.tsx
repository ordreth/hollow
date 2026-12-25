import { PencilLine } from "lucide-react";
import { useState } from "react";
import { Button } from "../../../button";
import "../../../button/button.css";
import { Field, Form } from "../../../field";
import "../../../field/field.css";
import { Popover } from "../../../popover";
import { springPopup } from "../../../popover/motion";

export default function Rename() {
  const [open, setOpen] = useState(false);
  const [boat, setBoat] = useState("Little Heron");
  return (
    <>
      <output>The boat is called {boat}.</output>
      <Popover.Root open={open} onOpenChange={(next) => setOpen(next)}>
        <Popover.Trigger render={<Button leading={<PencilLine />} />}>Rename the boat</Popover.Trigger>
        <Popover.Content render={springPopup}>
          <Popover.Title>Rename the boat</Popover.Title>
          <Form<{ boat: string }>
            onFormSubmit={(values) => {
              setBoat(values.boat);
              setOpen(false);
            }}
          >
            <Field.Root name="boat">
              <Field.Label>New name</Field.Label>
              <Field.Input defaultValue={boat} required />
              <Field.Error match="valueMissing">A boat needs a name.</Field.Error>
            </Field.Root>
            <Button type="submit" data-variant="primary">
              Paint it on
            </Button>
          </Form>
        </Popover.Content>
      </Popover.Root>
    </>
  );
}
