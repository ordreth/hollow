import { Pagination, pageRange } from "@ordreth/hollow/pagination";
import { NextIcon, PreviousIcon } from "@ordreth/hollow/pagination/icons";
import { type MouseEvent, useState } from "react";

const long = "Pagination entry with words enough to be wider than a narrow screen, and then a few more of them";

export default function PaginationPart() {
  const [page, setPage] = useState(2);
  const [step, setStep] = useState(1);
  const [many, setMany] = useState(false);
  const turn = (next: number) => (event: MouseEvent) => {
    event.preventDefault();
    setPage(next);
  };
  return (
    <>
      <Pagination.Root aria-label="Pagination main">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link
              aria-label="Pagination previous"
              leading={<PreviousIcon />}
              disabled={page === 1}
              href={`#pagination-${page - 1}`}
              onClick={turn(page - 1)}
            />
          </Pagination.Item>
          {pageRange(page, 9).map((item) => (
            <Pagination.Item key={item}>
              {typeof item === "number" ? (
                <Pagination.Link current={item === page} href={`#pagination-${item}`} onClick={turn(item)}>
                  Pagination {item}
                </Pagination.Link>
              ) : (
                <Pagination.Ellipsis aria-label="Pagination more" />
              )}
            </Pagination.Item>
          ))}
          <Pagination.Item>
            <Pagination.Link
              aria-label="Pagination next"
              icon={<NextIcon />}
              disabled={page === 9}
              href={`#pagination-${page + 1}`}
              onClick={turn(page + 1)}
            />
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>

      <Pagination.Root aria-label="Pagination steps">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Button disabled={step === 1} onClick={() => setStep(step - 1)}>
              Pagination back
            </Pagination.Button>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Button className="rounded-none">Pagination styled</Pagination.Button>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Button disabled={step === 2} onClick={() => setStep(step + 1)}>
              Pagination forth
            </Pagination.Button>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Button>{long}</Pagination.Button>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>

      <Pagination.Root aria-label="Pagination mirrored" dir="rtl">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Button aria-label="Pagination mirrored back" leading={<PreviousIcon />} />
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Button aria-label="Pagination mirrored on" icon={<NextIcon />} />
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>

      <button type="button" onClick={() => setMany(!many)}>
        Pagination crowd
      </button>
      {many && (
        <Pagination.Root aria-label="Pagination long">
          <Pagination.List>
            {pageRange(1, 500, Number.POSITIVE_INFINITY).map((item) => (
              <Pagination.Item key={item}>
                <Pagination.Link href={`#pagination-${item}`}>Pagination no. {item}</Pagination.Link>
              </Pagination.Item>
            ))}
          </Pagination.List>
        </Pagination.Root>
      )}
    </>
  );
}
