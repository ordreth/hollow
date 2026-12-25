import { PreviewCard } from "../../../preview-card";
import { springPopup } from "../../../preview-card/motion";

// drawn here: an example asks nothing of another host
function Sea() {
  return (
    <svg className="card-sea" viewBox="0 0 160 70" width="160" height="70" aria-hidden="true">
      <rect width="160" height="70" fill="#1b1f4b" />
      <circle cx="120" cy="24" r="11" fill="#ffd166" />
      <path d="M0 46q20-12 40 0t40 0 40 0 40 0v24H0z" fill="#3a4fd8" />
      <path d="M0 58q20-10 40 0t40 0 40 0 40 0v12H0z" fill="#06d6a0" />
    </svg>
  );
}

export default function Picture() {
  return (
    <PreviewCard.Root>
      <p className="card-passage">
        This week: <PreviewCard.Trigger href="#/slider">setting the tide by hand</PreviewCard.Trigger>
      </p>
      <PreviewCard.Content side="top" render={springPopup}>
        <PreviewCard.Arrow />
        <div className="card-look">
          <Sea />
          <strong>Slider</strong>
          <p>A value, or a range of two, dragged or stepped with the arrow keys.</p>
        </div>
      </PreviewCard.Content>
    </PreviewCard.Root>
  );
}
