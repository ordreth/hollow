import { useState } from "react";
import { Pagination, pageRange } from "../../pagination";
import { NextIcon, PreviousIcon } from "../../pagination/icons";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one list
const W = 264;
const H = 128;
const TOP = 46;
const SIZE = 32;
const GAP = 4;
const LEFT = (W - 7 * SIZE - 6 * GAP) / 2;
const place = (index: number) =>
  ({ position: "absolute", left: LEFT + index * (SIZE + GAP), top: TOP, width: SIZE, height: SIZE }) as const;

const count = 9;

type Seen = { page: number };

function Behaviour({ page }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>&lt;nav aria-label="Specimen sheets"&gt;</code>
      <code style={{ top: 24 }}>&lt;ul&gt; &lt;li&gt; …</code>
      <code style={{ top: 92 }}>aria-current="page" on {page}</code>
      <code style={{ top: 114 }}>{page === 1 ? "Previous: aria-disabled" : "Previous: ready"}</code>
    </div>
  );
}

function Numbers({ page }: Seen) {
  return (
    <div className="aria">
      <code style={{ top: 70 }}>
        pageRange({page}, {count}, 0)
      </code>
      <code style={{ top: 92 }}>{JSON.stringify(pageRange(page, count, 0)).replaceAll("-ellipsis", "")}</code>
    </div>
  );
}

function Core({ page }: Seen) {
  return (
    <div className="bones">
      {["prev", ...pageRange(page, count, 0), "next"].map((item, index) => (
        <span key={item} style={{ ...place(index), alignItems: "center", justifyContent: "center", padding: 0 }}>
          li
        </span>
      ))}
    </div>
  );
}

// the chevrons are a layer of their own, so they are drawn apart from the boxes they sit in
function Surface({ page }: Seen) {
  return (
    <>
      {["prev", ...pageRange(page, count, 0), "next"].map((item, index) => (
        <span
          key={item}
          data-part={typeof item === "number" || index === 0 || index === 6 ? "pagination-button" : undefined}
          data-current={item === page ? "" : undefined}
          data-disabled={(index === 0 && page === 1) || (index === 6 && page === count) ? "" : undefined}
          style={{
            ...place(index),
            minWidth: 0,
            minHeight: 0,
            display: "grid",
            placeItems: "center",
            padding: 0,
          }}
        >
          {typeof item === "number" ? item : index === 0 || index === 6 ? "" : "…"}
        </span>
      ))}
    </>
  );
}

function Chevrons() {
  return (
    <>
      {[PreviousIcon, NextIcon].map((Icon, index) => (
        <span key={Icon.name} style={{ ...place(index * 6), display: "grid", placeItems: "center" }}>
          <Icon />
        </span>
      ))}
    </>
  );
}

export function Anatomy() {
  const [page, setPage] = useState(1);

  // back to front
  const planes: Plane[] = [
    {
      name: "Behaviour",
      text: "A named nav, a list and the current page",
      hollow: true,
      node: <Behaviour page={page} />,
    },
    { name: "Numbers", text: "pageRange says which to show", hollow: true, node: <Numbers page={page} /> },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core page={page} /> },
    { name: "Surface", text: "pagination.css over data attributes", node: <Surface page={page} /> },
    { name: "Chevrons", text: "pagination/icons, mirrored in right-to-left", node: <Chevrons /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={H}>
      <div className="driver pagination-driver">
        <Pagination.Root aria-label="Specimen sheets">
          <Pagination.List>
            <Pagination.Item>
              <Pagination.Button
                aria-label="Sheet before"
                leading={<PreviousIcon />}
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              />
            </Pagination.Item>
            {pageRange(page, count, 0).map((item) => (
              <Pagination.Item key={item}>
                {typeof item === "number" ? (
                  <Pagination.Button current={item === page} aria-label={`Sheet ${item}`} onClick={() => setPage(item)}>
                    {item}
                  </Pagination.Button>
                ) : (
                  <Pagination.Ellipsis />
                )}
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Button
                aria-label="Sheet after"
                icon={<NextIcon />}
                disabled={page === count}
                onClick={() => setPage(page + 1)}
              />
            </Pagination.Item>
          </Pagination.List>
        </Pagination.Root>
        <p>Turn a sheet, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
