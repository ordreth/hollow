import { Popover } from "../../../popover";

const word = {
  minWidth: 0,
  minHeight: 0,
  padding: 0,
  border: 0,
  background: "none",
  textDecoration: "underline dotted",
  textUnderlineOffset: "0.25em",
  fontWeight: 700,
};

export default function Glossary() {
  return (
    <p style={{ maxWidth: "20rem", padding: "0 1rem", textAlign: "center" }}>
      The shell is a{" "}
      <Popover.Root>
        <Popover.Trigger openOnHover delay={150} closeDelay={150} style={word}>
          nautilus
        </Popover.Trigger>
        <Popover.Content side="top">
          <Popover.Arrow />
          <Popover.Title>Nautilus</Popover.Title>
          <Popover.Description>A sea animal that lives in the last room of its own shell.</Popover.Description>
          <a href="#/popover" style={{ textDecoration: "underline" }}>
            More on popovers
          </a>
        </Popover.Content>
      </Popover.Root>
      , and it floats by filling the other rooms with gas.
    </p>
  );
}
