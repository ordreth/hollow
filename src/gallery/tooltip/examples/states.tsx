import { Button } from "@base-ui/react/button";
import { Tooltip } from "../../../tooltip";

const holds = "the boat stays put";
const why = "Publish: waits for the tests to pass";

export default function States() {
  return (
    <>
      <Tooltip.Root>
        <Tooltip.Trigger aria-label={`Drop anchor: ${holds}`}>Drop anchor</Tooltip.Trigger>
        <Tooltip.Content>
          <Tooltip.Arrow />
          {holds}
        </Tooltip.Content>
      </Tooltip.Root>
      <Tooltip.Root disabled>
        <Tooltip.Trigger>Hints off</Tooltip.Trigger>
        <Tooltip.Content>Never shown</Tooltip.Content>
      </Tooltip.Root>
      <Tooltip.Root>
        {/* A disabled button takes neither pointer nor focus, so it could not say why. This one can. */}
        <Tooltip.Trigger aria-label={why} closeOnClick={false} render={<Button disabled focusableWhenDisabled />}>
          Publish
        </Tooltip.Trigger>
        <Tooltip.Content>
          <Tooltip.Arrow />
          {why}
        </Tooltip.Content>
      </Tooltip.Root>
    </>
  );
}
