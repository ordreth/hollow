import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { useRef } from "react";

type Entry = { label: string; hint: string; run: () => void };
export type Entries = { value: string; items: Entry[] };

export function Palette({ open, onOpenChange, entries }: PaletteProps) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="palette-backdrop" />
        <Dialog.Popup className="palette" initialFocus={input}>
          <Dialog.Title className="sr-only">Search the gallery</Dialog.Title>
          <Autocomplete.Root
            items={entries}
            itemToStringValue={(entry: Entry) => `${entry.label} ${entry.hint}`}
            open
            inline
            autoHighlight="always"
            keepHighlight
          >
            <Autocomplete.Input ref={input} aria-label="Search" placeholder="Where to?" />
            <Autocomplete.Empty className="palette-empty">Nothing by that name.</Autocomplete.Empty>
            <Autocomplete.List className="palette-list">
              {(group: Entries) => (
                <Autocomplete.Group key={group.value} items={group.items}>
                  <Autocomplete.GroupLabel className="palette-group">{group.value}</Autocomplete.GroupLabel>
                  <Autocomplete.Collection>
                    {(entry: Entry) => (
                      <Autocomplete.Item
                        key={entry.label + entry.hint}
                        value={entry}
                        className="palette-item"
                        onClick={() => {
                          onOpenChange(false);
                          // after the dialog has given the focus back, or it would undo a scroll
                          setTimeout(entry.run, 60);
                        }}
                      >
                        <span>{entry.label}</span>
                        <small>{entry.hint}</small>
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              )}
            </Autocomplete.List>
          </Autocomplete.Root>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type PaletteProps = { open: boolean; onOpenChange: (open: boolean) => void; entries: Entries[] };
