import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router';

/**
 * The main heading of a page. After moving between pages it takes focus, so
 * screen reader and keyboard users start at the top of the new page.
 */
export function PageHeading({ children }: { children: ReactNode }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { key } = useLocation();

  useEffect(() => {
    // The first page someone opens has the key "default". Leave focus alone there.
    if (key !== 'default') headingRef.current?.focus();
  }, [key]);

  return (
    <h1 ref={headingRef} tabIndex={-1}>
      {children}
    </h1>
  );
}
