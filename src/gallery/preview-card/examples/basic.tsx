import { PreviewCard } from "../../../preview-card";

export default function Passage() {
  return (
    <p className="card-passage">
      Before you cast off, read how the{" "}
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#/dialog">dialog holds its focus</PreviewCard.Trigger>
        <PreviewCard.Content>
          <div className="card-look">
            <strong>Dialog</strong>
            <p>A window over the page, which keeps the keyboard inside until it is closed.</p>
            <small>Overlays · 3 minute read</small>
          </div>
        </PreviewCard.Content>
      </PreviewCard.Root>
      , so nobody is left outside on a keyboard.
    </p>
  );
}
