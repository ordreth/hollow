import { PreviewCard } from "../../../preview-card";
import { springPopup } from "../../../preview-card/motion";

const pages = [
  { slug: "select", name: "Choosing one of many", text: "A list that opens from its button and remembers the choice." },
  {
    slug: "combobox",
    name: "Choosing by typing",
    text: "A field that narrows its own list as letters arrive, and can hold several answers at once.",
  },
  { slug: "tooltip", name: "Naming a button", text: "A few words for the eyes." },
];

// what joins links to a card that is not around them
const look = PreviewCard.createHandle<(typeof pages)[number]>();

export default function Shelf() {
  return (
    <>
      <ul className="card-shelf">
        {pages.map((page) => (
          <li key={page.slug}>
            <PreviewCard.Trigger handle={look} payload={page} href={`#/${page.slug}`}>
              {page.name}
            </PreviewCard.Trigger>
          </li>
        ))}
      </ul>
      <PreviewCard.Root handle={look}>
        {({ payload }) => (
          <PreviewCard.Content side="right" sideOffset={12} render={springPopup}>
            <PreviewCard.Arrow />
            <PreviewCard.Viewport>
              {payload && (
                <div className="card-look">
                  <strong>{payload.name}</strong>
                  <p>{payload.text}</p>
                </div>
              )}
            </PreviewCard.Viewport>
          </PreviewCard.Content>
        )}
      </PreviewCard.Root>
    </>
  );
}
