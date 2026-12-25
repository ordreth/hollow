import { useState } from "react";
import { Pagination } from "../../../pagination";
import { NextIcon, PreviousIcon } from "../../../pagination/icons";
import "../../../pagination/pagination.css";

const frames = 24;

export default function Reel() {
  const [frame, setFrame] = useState(1);
  return (
    <div className="pagination-reel">
      {/* a moon that waxes and wanes along the reel */}
      <div className="pagination-moon" aria-hidden="true">
        <span style={{ translate: `${((frame - 1) / (frames - 1)) * 200 - 100}% 0` }} />
      </div>
      <Pagination.Root aria-label="Moon reel">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Button
              aria-label="Earlier frame"
              leading={<PreviousIcon />}
              disabled={frame === 1}
              onClick={() => setFrame(frame - 1)}
            />
          </Pagination.Item>
          {/* no numbers to press: the place is said in words, and read out when it changes */}
          <Pagination.Item>
            <output>
              Frame {frame} of {frames}
            </output>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Button
              aria-label="Later frame"
              icon={<NextIcon />}
              disabled={frame === frames}
              onClick={() => setFrame(frame + 1)}
            />
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
    </div>
  );
}
