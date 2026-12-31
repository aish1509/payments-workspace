import { Link } from 'react-router';
import { Button } from '../../components/Button';
import { Notice } from '../../components/Notice';
import type { BulkAction, BulkResult } from '../../types/payment';
import styles from './BulkResultNotice.module.css';

const pastTense: Record<BulkAction, string> = {
  retry: 'went through',
  pause: 'paused',
  resume: 'resumed',
};

function countLabel(count: number) {
  return count === 1 ? '1 payment' : `${count} payments`;
}

interface BulkResultNoticeProps {
  action: BulkAction;
  result: BulkResult;
  onDismiss: () => void;
}

/** Says what a bulk action did, including any payments it couldn't change and why. */
export function BulkResultNotice({ action, result, onDismiss }: BulkResultNoticeProps) {
  const { succeeded, failed } = result;
  const title =
    succeeded.length > 0
      ? `${countLabel(succeeded.length)} ${pastTense[action]}`
      : 'None of those payments could be changed';

  return (
    <div className={styles.wrapper}>
      {/* The key makes each new result a new notice, so it takes focus every time. */}
      <Notice
        key={[...succeeded, ...failed.map((item) => item.id)].join()}
        tone={failed.length > 0 ? 'error' : 'success'}
        title={title}
        takesFocus
      >
        {failed.length > 0 && (
          <>
            <p>{countLabel(failed.length)} couldn’t be updated:</p>
            <ul>
              {failed.map((item) => (
                <li key={item.id}>
                  <Link to={`/payments/${item.id}`}>{item.payee}</Link>: {item.message}
                </li>
              ))}
            </ul>
          </>
        )}
        <Button variant="secondary" onClick={onDismiss}>
          Dismiss
        </Button>
      </Notice>
    </div>
  );
}
