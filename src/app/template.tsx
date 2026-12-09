
import type { ReactNode } from "react";

/**
 * Page transition wrapper.
 *
 * Re-mounts during navigation so each page
 * receives a fresh entrance animation.
 */
export default function Template({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="page-enter">
      {children}
    </div>
  );
}
