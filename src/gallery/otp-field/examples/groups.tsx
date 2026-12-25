import { Field } from "../../../field";
import "../../../field/field.css";
import { OTPField } from "../../../otp-field";
import "../../../otp-field/otp-field.css";

const box = (place: number) => <OTPField.Input key={place} aria-label={`Vault key, character ${place} of 8`} />;

export default function Vault() {
  return (
    <Field.Root>
      <Field.Label>Vault key</Field.Label>
      {/* letters and digits, written in capitals however they are typed or pasted */}
      <OTPField.Root length={8} validationType="alphanumeric" normalizeValue={(value) => value.toUpperCase()}>
        <OTPField.Input />
        {[2, 3, 4].map(box)}
        <OTPField.Separator />
        {[5, 6, 7, 8].map(box)}
      </OTPField.Root>
      <Field.Description>Two halves of four. Paste it with its dash: that is left out.</Field.Description>
    </Field.Root>
  );
}
