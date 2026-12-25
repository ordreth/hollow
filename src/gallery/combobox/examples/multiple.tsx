import { useId } from "react";
import { Combobox } from "../../../combobox";
import { CheckIcon, CloseIcon } from "../../../combobox/icons";
import { springPopup } from "../../../combobox/motion";

const toppings = ["Basil", "Capers", "Mushroom", "Olives", "Onion", "Rocket"];

export default function Multiple() {
  const id = useId();
  return (
    <Combobox.Root multiple items={toppings} defaultValue={["Basil"]}>
      <div>
        <label htmlFor={id}>Toppings</label>
        <br />
        <Combobox.InputGroup style={{ width: "18rem" }}>
          <Combobox.Chips>
            <Combobox.Value>
              {(chosen: string[]) =>
                chosen.map((topping) => (
                  <Combobox.Chip key={topping}>
                    {topping}
                    <Combobox.ChipRemove aria-label={`Remove ${topping}`} icon={<CloseIcon />} />
                  </Combobox.Chip>
                ))
              }
            </Combobox.Value>
            <Combobox.Input id={id} placeholder="Add" />
          </Combobox.Chips>
        </Combobox.InputGroup>
      </div>
      <Combobox.Content render={springPopup}>
        <Combobox.Empty>We do not have that.</Combobox.Empty>
        <Combobox.List>
          {(topping: string) => (
            <Combobox.Item key={topping} value={topping} indicator={<CheckIcon />}>
              {topping}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}
