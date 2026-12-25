import { type ComponentProps, useState } from "react";
import { Pagination, pageRange } from "../../../pagination";
import { NextIcon, PreviousIcon } from "../../../pagination/icons";
import "../../../pagination/pagination.css";

const lines = [
  "The harbour keeps its lamps for boats that left.",
  "A heron reads the river one word at a time.",
  "Salt on the sill: the sea has been to visit.",
  "My grandmother folded the weather into sheets.",
  "Nine pears, and the ladder still in the tree.",
  "The fog returns what it borrowed, mostly.",
  "I wound the clock so the house would not feel alone.",
  "Snow writes a draft, then thinks better of it.",
  "Every gate in the valley has its own complaint.",
  "The moth mistakes my page for a window.",
  "Low tide, and the whole bay shows its handwriting.",
  "Keep the last match for the morning you need it.",
];

// Stands in for your router's link: it takes `to`, keeps a real address, and changes the page without a reload.
function RouterLink({ to, visit, onClick, ...props }: ComponentProps<"a"> & { to: string; visit: () => void }) {
  return (
    <a
      {...props}
      href={to}
      onClick={(event) => {
        onClick?.(event);
        // a new tab or window is the browser's business
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        visit();
      }}
    />
  );
}

export default function Poems() {
  const [page, setPage] = useState(1);
  const to = (poem: number) => (
    // the hash is only because this gallery lives in it
    <RouterLink to={`?poem=${poem}#/pagination`} visit={() => setPage(poem)} />
  );

  return (
    <div className="pagination-book">
      <blockquote key={page}>
        <p>{lines[page - 1]}</p>
        <cite>Poem {page}</cite>
      </blockquote>
      <Pagination.Root aria-label="Tide poems">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link
              aria-label="Previous poem"
              leading={<PreviousIcon />}
              disabled={page === 1}
              render={to(page - 1)}
            />
          </Pagination.Item>
          {pageRange(page, lines.length).map((item) => (
            <Pagination.Item key={item}>
              {typeof item === "number" ? (
                <Pagination.Link current={item === page} aria-label={`Poem ${item}`} render={to(item)}>
                  {item}
                </Pagination.Link>
              ) : (
                <Pagination.Ellipsis />
              )}
            </Pagination.Item>
          ))}
          <Pagination.Item>
            <Pagination.Link
              aria-label="Next poem"
              icon={<NextIcon />}
              disabled={page === lines.length}
              render={to(page + 1)}
            />
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
    </div>
  );
}
