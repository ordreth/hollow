import { useState } from "react";
import { Avatar } from "../../avatar";
import "../../avatar/avatar.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Crew from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Lost from "./examples/failing";
import failingSource from "./examples/failing.tsx?raw";
import Sizes from "./examples/sizes";
import sizesSource from "./examples/sizes.tsx?raw";
import { Playground } from "./Playground";

function KeyboardSpecimen() {
  const [chosen, setChosen] = useState("nobody");
  // a button of its own, or a link: the avatar alone takes no focus
  const button = (name: string, initials: string) => (
    <Avatar.Root render={<button type="button" />} onClick={() => setChosen(name)}>
      <Avatar.Fallback aria-label={name}>{initials}</Avatar.Fallback>
    </Avatar.Root>
  );
  return (
    <div className="avatar-keys">
      {button("Nell Basalt", "NB")}
      <Avatar.Root>
        <Avatar.Fallback aria-label="Sol Chert">SC</Avatar.Fallback>
      </Avatar.Root>
      {button("Tam Dolomite", "TD")}
      <output>Chosen: {chosen}.</output>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Avatar } from "@ordreth/hollow/avatar";
// only if you want it
import "@ordreth/hollow/avatar/avatar.css";`,
  Anatomy,
  Playground,
  playgroundText: "Tear the photo, and the initials stand in for it.",
  examples: [
    {
      id: "basic",
      title: "A face, or a stand-in",
      text: "The picture shows once it has loaded. Until then, and without one, the fallback is there.",
      Demo: Crew,
      source: published(basicSource),
    },
    {
      id: "failing",
      title: "A photo that fails",
      text: "No broken-picture sign: the fallback takes its place, under the same name.",
      Demo: Lost,
      source: published(failingSource),
    },
    {
      id: "sizes",
      title: "Sizes and a team",
      text: "One variable sets the size. Overlapping them is a margin of the app, and beside a name an avatar stays quiet.",
      Demo: Sizes,
      source: published(sizesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Reach an avatar that is a button or a link; any other is passed" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "Press the button the avatar is" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Avatar.Root",
      text: "The frame, a span. It takes every prop of Base UI's Avatar.Root; render makes it a link or a button.",
      props: [["render", "element | function", "Another element than a span: a button, a link."]],
    },
    {
      part: "Avatar.Image",
      text: "The picture, loaded aside and put in the page once it is there. The app gives the address; nothing else is asked for.",
      props: [
        ["src, srcSet", "string", "What to load."],
        ["alt", "string", 'The name of the person. "" when the name is written beside it.'],
        ["onLoadingStatusChange", "(status) => void", "idle, loading, loaded or error."],
        ["keepMounted", "boolean", 'The img is there from the start and loads in place, as for loading="lazy".'],
      ],
    },
    {
      part: "Avatar.Fallback",
      text: "Initials or a sign, while there is no picture. With a name it is read as a picture of that name.",
      props: [
        ["aria-label, aria-labelledby", "string", "The name. Without one the children are read as text."],
        ["delay", "number", "Milliseconds to wait, so that a quick picture is not preceded by a flash of initials."],
      ],
    },
  ],
  attributes: [
    ["data-part", "Always: avatar-root, avatar-image, avatar-fallback"],
    ["data-starting-style, data-ending-style", "On the image, as it arrives and leaves"],
    ["data-loading, data-error", "On the image with keepMounted, while it has no picture"],
    ["--avatar-size", "A variable of the root: its width and height, and the size of its letters"],
  ],
};
