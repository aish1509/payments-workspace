import { useRef } from 'react';
import { Link, Route, Routes } from 'react-router';
import { NewPaymentPage } from '../features/payments/NewPaymentPage';
import { PaymentDetailsPage } from '../features/payments/PaymentDetailsPage';
import { PaymentsPage } from '../features/payments/PaymentsPage';
import styles from './App.module.css';
import { DemoControls } from './DemoControls';
import { NotFoundPage } from './NotFoundPage';

export function App() {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <div className={styles.app}>
      {/* A button rather than a link, because the # in the address is used for routing. */}
      <button type="button" className={styles.skip} onClick={() => mainRef.current?.focus()}>
        Skip to content
      </button>

      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link to="/" className={styles.logo}>
            Payments workspace
          </Link>
          <a href="https://aish1509.github.io/project/">About this project</a>
        </div>
      </header>

      <main ref={mainRef} tabIndex={-1} className={styles.main}>
        <Routes>
          <Route path="/" element={<PaymentsPage />} />
          <Route path="/payments/new" element={<NewPaymentPage />} />
          <Route path="/payments/:id" element={<PaymentDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <DemoControls />
    </div>
  );
}
