import styles from "./TaskItem.module.css";
import { Badge } from "./Badge.jsx";

export function TaskItem({ title, priority, done, onToggle, onRemove }) {
  return (
    <li className={styles.item}>
      <div className={styles.info} onClick={onToggle}>
        <input type="checkbox" checked={Boolean(done)} readOnly />
        <span className={`${styles.title} ${done ? styles.done : ""}`}>{title}</span>
        <Badge priority={priority} />
      </div>
      {onRemove && (
        <button type="button" className={styles.deleteBtn} onClick={onRemove}>
          Delete
        </button>
      )}
    </li>
  );
}