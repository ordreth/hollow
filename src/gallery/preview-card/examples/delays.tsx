import { PreviewCard } from "../../../preview-card";

const paces = [
  { name: "Answers at once", slug: "button", delay: 0, closeDelay: 0 },
  { name: "Waits as usual", slug: "field", delay: undefined, closeDelay: undefined },
  { name: "Lingers to be read", slug: "tabs", delay: 200, closeDelay: 1200 },
];

export default function Paces() {
  return (
    <ul className="card-paces">
      {paces.map(({ name, slug, delay, closeDelay }) => (
        <li key={name}>
          <PreviewCard.Root>
            <PreviewCard.Trigger href={`#/${slug}`} delay={delay} closeDelay={closeDelay}>
              {name}
            </PreviewCard.Trigger>
            <PreviewCard.Content side="right">
              <div className="card-look">
                <p>
                  delay {delay ?? 600} ms, closeDelay {closeDelay ?? 300} ms
                </p>
              </div>
            </PreviewCard.Content>
          </PreviewCard.Root>
        </li>
      ))}
    </ul>
  );
}
