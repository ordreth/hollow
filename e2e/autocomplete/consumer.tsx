import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Autocomplete } from "@ordreth/hollow/autocomplete";
import { ChevronIcon, CloseIcon } from "@ordreth/hollow/autocomplete/icons";
import { springPopup } from "@ordreth/hollow/autocomplete/motion";

const many = Array.from({ length: 1000 }, (_, index) => `Suggestion ${index}`);
const long = "Administrator with full access to billing, members and every single workspace of the company";

function Typed({ name, items }: { name: string; items: string[] }) {
  return (
    <Autocomplete.Root items={items}>
      <Autocomplete.InputGroup>
        <Autocomplete.Input aria-label={name} placeholder={name} />
        <Autocomplete.Clear aria-label={`${name}: clear`} icon={<CloseIcon />} />
        <Autocomplete.Trigger aria-label={`${name}: open`} icon={<ChevronIcon />} />
      </Autocomplete.InputGroup>
      <Autocomplete.Content {...(name === "Autocomplete typed" && { render: springPopup })}>
        <Autocomplete.List>
          {(item: string) => (
            <Autocomplete.Item key={item} value={item}>
              {item}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
  );
}

export default function AutocompletePart() {
  return (
    <>
      <Form>
        <Field.Root name="wanted">
          <Autocomplete.Root required>
            <Autocomplete.Input aria-label="Autocomplete needed" />
          </Autocomplete.Root>
        </Field.Root>
        <button type="submit">Save autocomplete</button>
      </Form>
      <Typed name="Autocomplete typed" items={["Alpha"]} />
      <Typed name="Autocomplete thousand" items={many} />
      <div className="flex justify-end">
        <Typed name="Autocomplete broad" items={[long]} />
      </div>
    </>
  );
}
