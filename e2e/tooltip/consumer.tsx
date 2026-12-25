import { Dialog } from "@base-ui/react/dialog";
import { Tooltip } from "@ordreth/hollow/tooltip";
import { springPopup } from "@ordreth/hollow/tooltip/motion";
import { useState } from "react";

const long = "Delete the workspace with every member, invoice and file in it, and there is no way to bring it back";
const shared = Tooltip.createHandle<string>();
const crowd = Array.from({ length: 500 }, (_, index) => `Tooltip no. ${index}`);

function Plain({ name, words = name, spring }: { name: string; words?: string; spring?: boolean }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger delay={0}>{name}</Tooltip.Trigger>
      <Tooltip.Content {...(spring && { render: springPopup })}>
        <Tooltip.Arrow />
        {words}
      </Tooltip.Content>
    </Tooltip.Root>
  );
}

export default function TooltipPart() {
  const [many, setMany] = useState(false);
  return (
    <>
      <Plain name="Tooltip spring" spring />
      <Plain name="Tooltip plain" />
      <Tooltip.Root>
        <Tooltip.Trigger className="rounded-none" aria-label="Tooltip styled">
          ?
        </Tooltip.Trigger>
        <Tooltip.Content className="p-4">Styled by the app</Tooltip.Content>
      </Tooltip.Root>
      <div className="flex justify-end">
        <Plain name="Tooltip broad" words={long} />
        <Plain name="Tooltip word" words={"unbroken".repeat(12)} />
      </div>

      <Tooltip.Trigger handle={shared} payload="The first of the two">
        Tooltip first
      </Tooltip.Trigger>
      <Tooltip.Trigger handle={shared} payload="And the second, which has a lot more to say than the first">
        Tooltip second
      </Tooltip.Trigger>
      <Tooltip.Trigger handle={shared} payload={"unbroken".repeat(12)}>
        Tooltip third
      </Tooltip.Trigger>
      <Tooltip.Root handle={shared}>
        {({ payload }) => (
          <Tooltip.Content>
            <Tooltip.Arrow />
            <Tooltip.Viewport>{payload}</Tooltip.Viewport>
          </Tooltip.Content>
        )}
      </Tooltip.Root>

      <Dialog.Root>
        <Dialog.Trigger>Tooltip window</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup aria-label="Tooltip window" className="fixed top-1/3 left-4 z-50 bg-white p-4">
            <Plain name="Tooltip inside" />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      <button type="button" onClick={() => setMany(!many)}>
        Tooltip crowd
      </button>
      {many && crowd.map((name) => <Plain key={name} name={name} />)}
    </>
  );
}
