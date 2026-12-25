import { useState } from "react";
import { Pagination, pageRange } from "../../../pagination";
import { NextIcon, PreviousIcon } from "../../../pagination/icons";
import "../../../pagination/pagination.css";

const shades = ["Amber", "Slate", "Coral", "Moss", "Ivory", "Indigo", "Rust", "Pearl"];
const plants = ["fern", "poppy", "thistle", "sorrel", "yarrow", "clover", "sedge"];
const seeds = shades.flatMap((shade) => plants.map((plant) => `${shade} ${plant}`));
const size = 6;

export default function SeedDrawers() {
  const [page, setPage] = useState(1);
  // how many pages there are is the app's sum
  const count = Math.ceil(seeds.length / size);
  const first = (page - 1) * size;

  return (
    <div className="pagination-seeds">
      <ul key={page}>
        {seeds.slice(first, first + size).map((seed) => (
          <li key={seed}>{seed}</li>
        ))}
      </ul>
      <output>
        Showing {first + 1}–{Math.min(first + size, seeds.length)} of {seeds.length} seeds
      </output>
      <Pagination.Root aria-label="Seed drawers">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Button
              aria-label="Previous drawer"
              leading={<PreviousIcon />}
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            />
          </Pagination.Item>
          {pageRange(page, count).map((item) => (
            <Pagination.Item key={item}>
              {typeof item === "number" ? (
                <Pagination.Button current={item === page} aria-label={`Drawer ${item}`} onClick={() => setPage(item)}>
                  {item}
                </Pagination.Button>
              ) : (
                <Pagination.Ellipsis />
              )}
            </Pagination.Item>
          ))}
          <Pagination.Item>
            <Pagination.Button
              aria-label="Next drawer"
              icon={<NextIcon />}
              disabled={page === count}
              onClick={() => setPage(page + 1)}
            />
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
    </div>
  );
}
