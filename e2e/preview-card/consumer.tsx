import { PreviewCard } from "@ordreth/hollow/preview-card";
import { springPopup } from "@ordreth/hollow/preview-card/motion";
import { useState } from "react";

const long = `The whole log of the voyage, ${"unbrokenword".repeat(8)} and everything that was said on the way`;
const shared = PreviewCard.createHandle<string>();
const crowd = Array.from({ length: 500 }, (_, index) => `PreviewCard no. ${index}`);

function Plain({ name, words = name, spring }: { name: string; words?: string; spring?: boolean }) {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger href="#preview-card" delay={0}>
        {name}
      </PreviewCard.Trigger>
      <PreviewCard.Content {...(spring && { render: springPopup })}>
        <PreviewCard.Arrow />
        {words}
      </PreviewCard.Content>
    </PreviewCard.Root>
  );
}

export default function PreviewCardPart() {
  const [many, setMany] = useState(false);
  return (
    <>
      <Plain name="PreviewCard spring" spring />
      <Plain name="PreviewCard plain" />
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#preview-card" className="no-underline" delay={0}>
          PreviewCard styled
        </PreviewCard.Trigger>
        <PreviewCard.Content className="p-8">Styled by the app</PreviewCard.Content>
      </PreviewCard.Root>
      <div className="flex justify-end">
        <Plain name="PreviewCard broad" words={long} />
      </div>

      <PreviewCard.Trigger handle={shared} payload="The first of the two" href="#preview-card" delay={0}>
        PreviewCard first
      </PreviewCard.Trigger>
      <PreviewCard.Trigger handle={shared} payload={long} href="#preview-card" delay={0}>
        PreviewCard second
      </PreviewCard.Trigger>
      <PreviewCard.Root handle={shared}>
        {({ payload }) => (
          <PreviewCard.Content>
            <PreviewCard.Arrow />
            <PreviewCard.Viewport>{payload}</PreviewCard.Viewport>
          </PreviewCard.Content>
        )}
      </PreviewCard.Root>

      <PreviewCard.Root>
        <PreviewCard.Trigger href="#preview-card" delay={0}>
          PreviewCard holding
        </PreviewCard.Trigger>
        <PreviewCard.Content>
          <a href="#preview-card">PreviewCard held</a>
        </PreviewCard.Content>
      </PreviewCard.Root>

      <button type="button" onClick={() => setMany(!many)}>
        PreviewCard crowd
      </button>
      {many && crowd.map((name) => <Plain key={name} name={name} />)}
    </>
  );
}
