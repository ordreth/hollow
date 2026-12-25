import { Dialog } from "../../../dialog";
import { CloseIcon } from "../../../dialog/icons";

const rules = [
  "Be kind to whoever reads this after you.",
  "Say what you mean in the first line.",
  "A button does what it says.",
  "Nothing moves that was not asked to.",
  "An error says what to do next.",
  "The keyboard goes everywhere the pointer goes.",
  "Colour is never the only sign.",
  "What can be undone needs no question.",
  "What cannot be undone asks first.",
  "Leave the page as you found it.",
  "Small is a feature.",
  "Read it once more before you send it.",
];

export default function HouseRules() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Read the house rules</Dialog.Trigger>
      <Dialog.Content>
        {/* first, so that the focus starts at the top and not at the button far below */}
        <Dialog.Close aria-label="Close the rules" icon={<CloseIcon />} />
        <Dialog.Title>House rules</Dialog.Title>
        <Dialog.Description>Taller than most screens: the whole dialog scrolls, the page does not.</Dialog.Description>
        {rules.map((rule, index) => (
          <p key={rule} style={{ paddingBlock: "1.25rem", borderBlockStart: "1px solid var(--ui-border)" }}>
            {index + 1}. {rule}
          </p>
        ))}
        <Dialog.Close>I have read them</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
}
