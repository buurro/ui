import { Button } from "../Button/Button";
import { cx } from "../../cx";
import "./Pagination.css";

export interface PaginationProps {
  page: number;
  hasNext: boolean;
  onChange: (page: number) => void;
  /** Optional "1,234 results" style summary shown alongside the page number. */
  summary?: string;
  className?: string;
}

/** Previous / page / next. Simple by design: cursor feeds have no page count. */
export function Pagination({
  page,
  hasNext,
  onChange,
  summary,
  className,
}: PaginationProps) {
  return (
    <nav className={cx("rui-pagination", className)} aria-label="Pagination">
      <Button
        variant="secondary"
        size="sm"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ← Previous
      </Button>

      <span className="rui-pagination-label">
        {summary && <span className="rui-pagination-summary">{summary}</span>}
        <span>Page {page}</span>
      </span>

      <Button
        variant="secondary"
        size="sm"
        disabled={!hasNext}
        onClick={() => onChange(page + 1)}
      >
        Next →
      </Button>
    </nav>
  );
}
