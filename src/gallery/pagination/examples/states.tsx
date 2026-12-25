import { useState } from "react";
import { Pagination } from "../../../pagination";
import { NextIcon, PreviousIcon } from "../../../pagination/icons";
import "../../../pagination/pagination.css";

export default function Ends() {
  const [step, setStep] = useState(3);
  return (
    <div className="pagination-ends">
      {/* on the first page a link has nowhere to go: no href, and Tab passes it by */}
      <Pagination.Root aria-label="Log book">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link disabled leading={<PreviousIcon />}>
              Newer
            </Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link current aria-label="Log 1" href="#/pagination">
              1
            </Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link icon={<NextIcon />} href="#/pagination">
              Older
            </Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>

      {/* a button keeps the focus when it runs out, so the keyboard is not sent back to the top */}
      <Pagination.Root aria-label="Knot lesson">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Button leading={<PreviousIcon />} disabled={step === 1} onClick={() => setStep(step - 1)}>
              Back
            </Pagination.Button>
          </Pagination.Item>
          {[1, 2, 3, 4].map((item) => (
            <Pagination.Item key={item}>
              <Pagination.Button current={item === step} aria-label={`Knot ${item}`} onClick={() => setStep(item)}>
                {item}
              </Pagination.Button>
            </Pagination.Item>
          ))}
          <Pagination.Item>
            <Pagination.Button icon={<NextIcon />} disabled={step === 4} onClick={() => setStep(step + 1)}>
              Onward
            </Pagination.Button>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
    </div>
  );
}
