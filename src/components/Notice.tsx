import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import styles from './Notice.module.css';

interface NoticeProps {
  tone: 'success' | 'error';
  title: string;
  /** Moves focus here when it appears. Use it when the button that was pressed has gone. */
  takesFocus?: boolean;
  children?: ReactNode;
}

export function Notice({ tone, title, takesFocus = false, children }: NoticeProps) {
  const noticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (takesFocus) noticeRef.current?.focus();
  }, [takesFocus]);

  return (
    <div
      ref={noticeRef}
      role={tone === 'error' ? 'alert' : 'status'}
      tabIndex={takesFocus ? -1 : undefined}
      className={`${styles.notice} ${styles[tone]}`}
    >
      <strong>{title}</strong>
      {children}
    </div>
  );
}
