import { Avatar } from "@ordreth/hollow/avatar";
import { Tooltip } from "@ordreth/hollow/tooltip";
import { useState } from "react";

// the policy takes pictures from the app's own host alone: the test answers for these two, one well and one not
const face = "/avatar-face.svg";

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        Avatar add many
      </button>
      {many &&
        Array.from({ length: 500 }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the rows never move
          <Avatar.Root key={index}>
            <Avatar.Image src={face} alt={`Avatar row ${index}`} />
            <Avatar.Fallback aria-label={`Avatar row ${index} waiting`}>AR</Avatar.Fallback>
          </Avatar.Root>
        ))}
    </>
  );
}

export default function AvatarPart() {
  const [torn, setTorn] = useState(false);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Avatar.Root>
          <Avatar.Image src={torn ? "/avatar-torn.svg" : face} alt="Avatar pictured" />
          <Avatar.Fallback aria-label="Avatar pictured">AP</Avatar.Fallback>
        </Avatar.Root>
        <button type="button" onClick={() => setTorn(!torn)}>
          Avatar tear
        </button>
        <Avatar.Root>
          <Avatar.Image keepMounted loading="lazy" src={face} alt="Avatar kept" />
        </Avatar.Root>
        <Avatar.Root>
          <Avatar.Fallback aria-label="Avatar lettered">AL</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root className="rounded-none">
          <Avatar.Fallback aria-label="Avatar restyled">AR</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root className="[--avatar-size:4rem]">
          <Avatar.Fallback aria-label="Avatar large">
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <circle cx="8" cy="8" r="6" />
            </svg>
          </Avatar.Fallback>
        </Avatar.Root>
        <Tooltip.Root>
          <Tooltip.Trigger render={<button type="button" aria-label="Avatar hinted" />}>
            <Avatar.Root aria-hidden="true">
              <Avatar.Fallback>AH</Avatar.Fallback>
            </Avatar.Root>
          </Tooltip.Trigger>
          <Tooltip.Content>Avatar hint</Tooltip.Content>
        </Tooltip.Root>
      </div>
      <Many />
    </>
  );
}
