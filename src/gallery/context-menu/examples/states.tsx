import { ContextMenu } from "../../../context-menu";

const tools = ["Dibber", "Fork", "Hoe", "Riddle", "Rake", "Secateurs", "Spade", "Trowel", "Twine", "Watering can"];

export default function ToolShed() {
  return (
    <div className="shed">
      <ContextMenu.Root>
        <ContextMenu.Trigger className="plot" role="group" aria-label="Tool shed">
          <b aria-hidden="true">🧰</b>
          Tool shed
        </ContextMenu.Trigger>
        <ContextMenu.Content aria-label="Tools" className="short">
          {tools.map((name, index) => (
            <ContextMenu.Item key={name} disabled={index % 4 === 3}>
              {name}
            </ContextMenu.Item>
          ))}
        </ContextMenu.Content>
      </ContextMenu.Root>
      {/* disabled, the area has the browser's own menu, and nothing to stop the Tab key for */}
      <ContextMenu.Root disabled>
        <ContextMenu.Trigger className="plot" role="group" aria-label="Locked shed" tabIndex={-1}>
          <b aria-hidden="true">🔒</b>
          Locked: your browser's menu
        </ContextMenu.Trigger>
        <ContextMenu.Content aria-label="Locked tools">
          <ContextMenu.Item>Pick the lock</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
    </div>
  );
}
