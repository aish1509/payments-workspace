import styles from './LoadingRows.module.css';

/** Grey bars that hold the page's shape while content loads. */
export function LoadingRows({ label, count = 6 }: { label: string; count?: number }) {
  return (
    <div role="status">
      <span className="visually-hidden">{label}</span>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={styles.row} />
      ))}
    </div>
  );
}
