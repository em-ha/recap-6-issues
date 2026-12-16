import type { ReactNode } from "react";

import type { Entry } from "./entries";
import { generatedUsedIn, generatedUses } from "./generated";

type ItemProps = { entry: Entry; children?: ReactNode };

export function Item({ entry, children }: ItemProps) {
  return (
    <div className="styleguide-item" data-component={entry.component}>
      <h3>{entry.name}</h3>
      <p>{entry.note}</p>
      {entry.component && (
        <dl>
          <dt>Uses</dt>
          <dd>{generatedUses(entry.component).join(", ") || "None"}</dd>
          <dt>Used in</dt>
          <dd>{generatedUsedIn(entry.component).join(", ") || "None"}</dd>
        </dl>
      )}
      {children}
    </div>
  );
}

export function State({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="styleguide-state">
      <span className="styleguide-label">{label}</span>
      {children}
    </div>
  );
}
