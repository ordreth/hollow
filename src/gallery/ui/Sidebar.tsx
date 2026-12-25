import { grouped } from "../components";
import { link } from "../router";

// The whole collection beside the page. A narrow screen has the header's menus instead.
export function Sidebar({ current }: { current: string }) {
  // a long list: open it where the reader is, without moving the page
  const reveal = (list: HTMLElement | null) => {
    const here = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && here) list.scrollTop = here.offsetTop - list.clientHeight / 2;
  };
  return (
    <nav ref={reveal} className="sidebar" aria-label="Index">
      {/* a button and not a link: the address after the # names the page */}
      <button type="button" className="skip" onClick={() => document.querySelector<HTMLElement>("h1")?.focus()}>
        Skip the index
      </button>
      {grouped.map(([group, members]) => (
        <section key={group} aria-labelledby={`index-${group}`}>
          <h2 id={`index-${group}`}>{group}</h2>
          <ul>
            {members.map(({ slug, name }) => (
              <li key={slug}>
                <a {...link(slug)} aria-current={current === slug ? "page" : undefined}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
