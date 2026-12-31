import { useState } from 'react';
import { mockServer } from '../api/mockServer';
import { paymentsApi } from '../api/paymentsApi';
import styles from './DemoControls.module.css';
import { useAppDispatch } from './store';

/** Lets anyone trying the demo see what happens when the server can't be reached. */
export function DemoControls() {
  const dispatch = useAppDispatch();
  const [isOffline, setIsOffline] = useState(false);

  function handleChange(offline: boolean) {
    setIsOffline(offline);
    mockServer.setOffline(offline);
    // Forget what's been loaded, so the page has to ask the server again.
    dispatch(paymentsApi.util.resetApiState());
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>This is a demo with made-up data. Refreshing the page starts it again.</p>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={isOffline}
            onChange={(event) => handleChange(event.target.checked)}
          />
          Pretend the connection is down
        </label>
      </div>
    </footer>
  );
}
