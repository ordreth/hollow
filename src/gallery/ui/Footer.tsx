import icon from "../../../brand/nautilus.svg?url";
import { grouped } from "../components";
import { EMAIL, GITHUB, ORDRETH } from "../links";
import { link, reducedMotion, toHome } from "../router";

const section = (id: string, name: string) => (
  <button type="button" onClick={() => toHome(id)}>
    {name}
  </button>
);

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-grid wrap">
        <div className="foot-about">
          <a className="foot-brand" {...link("")}>
            <img src={icon} alt="" width="40" height="40" />
            Hollow UI
          </a>
          <p>Accessible React components with an empty core and opt-in layers.</p>
          <a className="maker" href={ORDRETH}>
            <span className="maker-mark" aria-hidden="true" />
            <span>
              Made by <strong>Ordreth</strong>, an independent software studio
            </span>
          </a>
        </div>
        <nav className="foot-nav" aria-label="Footer">
          <div>
            <h2>Components</h2>
            <ul>
              {grouped.map(([group]) => (
                <li key={group}>{section(`group-${group}`, group)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Use it</h2>
            <ul>
              <li>{section("use", "Copy the source")}</li>
              <li>
                <a {...link("changelog")}>Changelog</a>
              </li>
              <li>
                <a {...link("support")}>Support</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Legal</h2>
            <ul>
              <li>
                <a {...link("terms")}>Terms of use</a>
              </li>
              <li>
                <a {...link("privacy")}>Privacy</a>
              </li>
              <li>
                <a {...link("security")}>Security</a>
              </li>
              <li>
                <a {...link("license")}>License</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Ordreth</h2>
            <ul>
              <li>
                <a href={ORDRETH}>ordreth.com</a>
              </li>
              <li>
                <a href={GITHUB}>GitHub</a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="foot-line wrap">
        <p>© 2026 Ordreth. MIT license. Behaviour by Base UI.</p>
        <button type="button" onClick={() => scrollTo({ top: 0, behavior: reducedMotion() ? "instant" : "smooth" })}>
          Back to top
        </button>
      </div>
      {/* the name once more, empty until it is touched */}
      <p className="foot-word" aria-hidden="true">
        {[..."Hollow UI"].map((letter, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the letters of one word never move
          <span key={index}>{letter === " " ? "\u00a0" : letter}</span>
        ))}
      </p>
    </footer>
  );
}
