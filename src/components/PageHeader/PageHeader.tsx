import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./PageHeader.css";

export interface PageHeaderProps {
  title: ReactNode;
  /** Terminal-font subtitle under the title. */
  description?: ReactNode;
  /** Right-aligned actions (buttons, timestamps, ...). */
  actions?: ReactNode;
  className?: string;
}

/** Page title row: uppercase title, terminal-font description, actions on the right. */
export function PageHeader({ title, description, actions, className }: PageHeaderProps) {
  return (
    <div className={cx("rui-page-header", className)}>
      <div>
        <h1>{title}</h1>
        {description && <p className="rui-page-description">{description}</p>}
      </div>
      {actions && <div className="rui-page-header-actions">{actions}</div>}
    </div>
  );
}
