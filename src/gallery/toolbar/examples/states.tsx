import { Toolbar } from "../../../toolbar";
import "../../../toolbar/toolbar.css";

export default function Looms() {
  return (
    <>
      <Toolbar.Root aria-label="Loom tools">
        <Toolbar.Button>Thread</Toolbar.Button>
        {/* still reached by the arrows, so that it can be found and read */}
        <Toolbar.Button disabled>Weave</Toolbar.Button>
        {/* passed over by them */}
        <Toolbar.Button disabled focusableWhenDisabled={false}>
          Dye
        </Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Group disabled aria-label="Finishing">
          <Toolbar.Button>Trim</Toolbar.Button>
          <Toolbar.Button>Press</Toolbar.Button>
        </Toolbar.Group>
      </Toolbar.Root>
      <Toolbar.Root disabled aria-label="Spare loom tools">
        <Toolbar.Button>Warp</Toolbar.Button>
        <Toolbar.Button>Weft</Toolbar.Button>
        <Toolbar.Input aria-label="Spare spools" defaultValue="0" />
      </Toolbar.Root>
    </>
  );
}
