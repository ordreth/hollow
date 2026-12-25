import { Dialog } from "@ordreth/hollow/dialog";
import { Field } from "@ordreth/hollow/field";
import { Popover } from "@ordreth/hollow/popover";
import { CloseIcon } from "@ordreth/hollow/popover/icons";
import { springPopup } from "@ordreth/hollow/popover/motion";
import { useState } from "react";

const rows = Array.from({ length: 100 }, (_, index) => `Line ${index}`);
const crowd = Array.from({ length: 500 }, (_, index) => `Popover no. ${index}`);
const long = "Administrator_with_full_access_to_billing_members_and_every_workspace_of_the_company";
const shared = Popover.createHandle<string>();
const words = "And the second, which has a lot more to say than the first, enough to need more than one line of it";

function Plain({ name }: { name: string }) {
  return (
    <Popover.Root>
      <Popover.Trigger>{name}</Popover.Trigger>
      <Popover.Content aria-label={name}>{name}</Popover.Content>
    </Popover.Root>
  );
}

export default function PopoverPart() {
  const [many, setMany] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <Popover.Root>
        <Popover.Trigger>Popover plain</Popover.Trigger>
        <Popover.Content>
          <Popover.Arrow />
          <Popover.Title>Popover plain title</Popover.Title>
          <Popover.Description>{long}</Popover.Description>
          <Popover.Close>Popover done</Popover.Close>
          <Popover.Close aria-label="Popover dismiss" icon={<CloseIcon />} />
        </Popover.Content>
      </Popover.Root>
      <Popover.Root>
        <Popover.Trigger className="mx-auto">Popover beside</Popover.Trigger>
        <Popover.Content side="inline-end" aria-label="Popover beside window">
          <Popover.Arrow />
          Beside
        </Popover.Content>
      </Popover.Root>
      <Popover.Root>
        <Popover.Trigger>Popover sprung</Popover.Trigger>
        <Popover.Content render={springPopup} aria-label="Popover sprung window">
          <Popover.Close>Popover back</Popover.Close>
        </Popover.Content>
      </Popover.Root>
      <Popover.Root>
        {/* the app's own classes have to win over the surface */}
        <Popover.Trigger className="rounded-none">Popover restyled</Popover.Trigger>
        <Popover.Content className="max-w-32 p-10" backdrop={{ className: "bg-transparent" }} aria-label="Restyled">
          Styled by the app
        </Popover.Content>
      </Popover.Root>
      <Popover.Root modal>
        <Popover.Trigger>Popover modal</Popover.Trigger>
        <Popover.Content backdrop={{}} aria-label="Popover modal window">
          <Popover.Close>Popover agreed</Popover.Close>
        </Popover.Content>
      </Popover.Root>
      <Popover.Root>
        <Popover.Trigger>Popover long</Popover.Trigger>
        <Popover.Content aria-label="Popover long list">
          {rows.map((row) => (
            <p key={row}>{row}</p>
          ))}
        </Popover.Content>
      </Popover.Root>

      <Popover.Trigger handle={shared} payload="The first">
        Popover first
      </Popover.Trigger>
      <Popover.Trigger handle={shared} payload={words}>
        Popover second
      </Popover.Trigger>
      <Popover.Root handle={shared}>
        {({ payload }) => (
          <Popover.Content render={springPopup} aria-label="Popover shared">
            <Popover.Arrow />
            <Popover.Viewport>{payload}</Popover.Viewport>
          </Popover.Content>
        )}
      </Popover.Root>

      <Dialog.Root>
        <Dialog.Trigger>Popover window</Dialog.Trigger>
        <Dialog.Content aria-label="Popover host">
          <Popover.Root>
            <Popover.Trigger>Popover inside</Popover.Trigger>
            <Popover.Content>
              <Popover.Title>Popover inside title</Popover.Title>
              <Field.Root>
                <Field.Label>Popover note</Field.Label>
                <Field.Input />
              </Field.Root>
            </Popover.Content>
          </Popover.Root>
        </Dialog.Content>
      </Dialog.Root>

      <button type="button" onClick={() => setMany(!many)}>
        Popover crowd
      </button>
      {many && crowd.map((name) => <Plain key={name} name={name} />)}
    </div>
  );
}
