import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Field, Fieldset, Form } from "@ordreth/hollow/field";
import { PasswordField, type RootProps } from "@ordreth/hollow/password-field";
import { HideIcon, ShowIcon } from "@ordreth/hollow/password-field/icons";
import { useState } from "react";

const long = "with_a_very_long_name_that_does_not_fit_on_any_narrow_screen_at_all";
const rows = Array.from({ length: 200 }, (_, index) => `PasswordField number ${index}`);

type Looks = { box?: string; input?: string; toggle?: string };

function One({ name, box, input, toggle, ...props }: RootProps & Looks & { name: string }) {
  return (
    <Field.Root>
      <Field.Label>{name}</Field.Label>
      <PasswordField.Root {...props}>
        <PasswordField.Group className={box}>
          <PasswordField.Input className={input} autoComplete="off" />
          <PasswordField.Toggle className={toggle} aria-label={`${name} show`} />
        </PasswordField.Group>
      </PasswordField.Root>
    </Field.Root>
  );
}

export default function PasswordFieldPart() {
  const [sent, setSent] = useState("");
  const [posted, setPosted] = useState("");
  const [many, setMany] = useState(false);
  return (
    <>
      <One name="PasswordField plain" />
      {/* the app's own classes have to win over the surface */}
      <One name="PasswordField restyled" box="rounded-none" input="text-right" toggle="rounded-none" />
      <One name={`PasswordField ${long}`} />
      <PasswordField.Root>
        <PasswordField.Input aria-label="PasswordField bare" autoComplete="off" />
        <PasswordField.Toggle aria-label="PasswordField bare show" icon={<ShowIcon />} revealedIcon={<HideIcon />} />
      </PasswordField.Root>
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <One name="PasswordField mirrored" />
        </div>
      </DirectionProvider>
      {/* no Field: the group is told by the Fieldset, or only by the browser */}
      <Fieldset.Root disabled>
        <PasswordField.Root>
          <PasswordField.Group>
            <PasswordField.Input aria-label="PasswordField closed" autoComplete="off" />
            <PasswordField.Toggle aria-label="PasswordField closed show" />
          </PasswordField.Group>
        </PasswordField.Root>
      </Fieldset.Root>
      <fieldset disabled>
        <PasswordField.Root>
          <PasswordField.Group>
            <PasswordField.Input aria-label="PasswordField shut" autoComplete="off" />
            <PasswordField.Toggle aria-label="PasswordField shut show" />
          </PasswordField.Group>
        </PasswordField.Root>
      </fieldset>
      <Form onFormSubmit={({ secret }) => setSent(`${String(secret).length}`)}>
        <Field.Root name="secret">
          <Field.Label>PasswordField secret</Field.Label>
          <PasswordField.Root>
            <PasswordField.Group>
              <PasswordField.Input required />
              <PasswordField.Toggle aria-label="PasswordField secret show" />
            </PasswordField.Group>
          </PasswordField.Root>
          <Field.Error match="valueMissing">PasswordField is needed</Field.Error>
        </Field.Root>
        <button type="submit">PasswordField send</button>
        <output>PasswordField sent {sent}</output>
      </Form>
      {/* a form of the browser's own */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setPosted(new URLSearchParams(new FormData(event.currentTarget) as never).toString());
        }}
      >
        <PasswordField.Root>
          <PasswordField.Input name="key" aria-label="PasswordField key" autoComplete="off" />
          <PasswordField.Toggle aria-label="PasswordField key show" />
        </PasswordField.Root>
        <button type="submit">PasswordField post</button>
        <button type="reset">PasswordField reset</button>
        <output>PasswordField posted {posted}</output>
      </form>
      <button type="button" onClick={() => setMany(!many)}>
        PasswordField two hundred
      </button>
      {many && rows.map((row) => <One key={row} name={row} />)}
    </>
  );
}
