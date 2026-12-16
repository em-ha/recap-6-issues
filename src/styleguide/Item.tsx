import type { ReactNode } from "react";

import type { Entry } from "./entries";

type ItemProps = { entry: Entry; children?: ReactNode };

export function Item({ entry, children }: ItemProps) {
  return (
    <div className="styleguide-item">
      <h3>{entry.name}</h3>
      <p>{entry.note}</p>
      <dl>
        <dt>Uses</dt>
        <dd>{entry.uses}</dd>
        <dt>Used in</dt>
        <dd>{entry.usedIn}</dd>
      </dl>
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
