import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { useState } from "react";
import { Dialog } from "../../../dialog";
import { Select } from "../../../select";
import { CheckIcon, ChevronIcon } from "../../../select/icons";

const stack = { display: "grid", gap: "0.75rem" };
const actions = { display: "flex", justifyContent: "flex-end", gap: "0.5rem" };
const box = { border: "1px solid var(--ui-border)", borderRadius: "var(--ui-radius)", padding: "0.5rem 0.75rem" };
const main = { ...box, background: "var(--ui-accent)", borderColor: "transparent", color: "var(--ui-surface)" };

export default function NewTask() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState("");
  return (
    <>
      <Dialog.Root open={open} onOpenChange={(next) => setOpen(next)}>
        <Dialog.Trigger>New task</Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>New task</Dialog.Title>
          <Form
            style={stack}
            onFormSubmit={(values) => {
              setSaved(`Added: ${values.task} (${values.priority})`);
              setOpen(false);
            }}
          >
            <Field.Root name="task" style={stack}>
              <Field.Label>What has to happen</Field.Label>
              <Field.Control required style={box} />
              <Field.Error match="valueMissing">Say what the task is.</Field.Error>
            </Field.Root>
            <Field.Root name="priority" style={stack}>
              <Select.Root defaultValue="Normal">
                <Select.Label>Priority</Select.Label>
                <Select.Trigger icon={<ChevronIcon />}>
                  <Select.Value />
                </Select.Trigger>
                <Select.Content>
                  {["Low", "Normal", "Urgent"].map((priority) => (
                    <Select.Item key={priority} value={priority} indicator={<CheckIcon />}>
                      {priority}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            </Field.Root>
            <div style={actions}>
              <Dialog.Close>Cancel</Dialog.Close>
              <button type="submit" style={main}>
                Add task
              </button>
            </div>
          </Form>
        </Dialog.Content>
      </Dialog.Root>
      <output>{saved}</output>
    </>
  );
}
