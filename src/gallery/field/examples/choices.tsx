import { useState } from "react";
import { Combobox } from "../../../combobox";
import { CheckIcon } from "../../../combobox/icons";
import "../../../combobox/combobox.css";
import { Field, Form } from "../../../field";
import { Select } from "../../../select";
import { ChevronIcon } from "../../../select/icons";
import "../../../select/select.css";

const seats = ["Window", "Aisle", "Middle"];
const airports = ["Lisbon", "Luanda", "Maputo", "Recife"];

export default function Booking() {
  const [booked, setBooked] = useState("");
  return (
    <Form<{ seat: string; airport: string }> onFormSubmit={(v) => setBooked(`${v.seat} seat to ${v.airport}`)}>
      <Field.Root name="seat">
        {/* a Select's trigger is a button: a div names it without passing its clicks on */}
        <Field.Label nativeLabel={false} render={<div />}>
          Seat
        </Field.Label>
        <Select.Root required>
          <Select.Trigger icon={<ChevronIcon />}>
            <Select.Value placeholder="Pick a seat" />
          </Select.Trigger>
          <Select.Content>
            {seats.map((seat) => (
              <Select.Item key={seat} value={seat} indicator={<CheckIcon />}>
                {seat}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Root>
        <Field.Description>Free on every flight.</Field.Description>
        <Field.Error match="valueMissing">Pick a seat.</Field.Error>
      </Field.Root>
      <Field.Root name="airport">
        <Field.Label>Airport</Field.Label>
        <Combobox.Root items={airports} required>
          <Combobox.Input placeholder="Where to?" />
          <Combobox.Content>
            <Combobox.Empty>We do not fly there.</Combobox.Empty>
            <Combobox.List>
              {(airport: string) => (
                <Combobox.Item key={airport} value={airport} indicator={<CheckIcon />}>
                  {airport}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Content>
        </Combobox.Root>
        <Field.Description>Type to narrow the list.</Field.Description>
        <Field.Error match="valueMissing">Pick an airport.</Field.Error>
      </Field.Root>
      <button type="submit">Book the flight</button>
      <output>{booked}</output>
    </Form>
  );
}
