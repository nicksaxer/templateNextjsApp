import cx from '@frontend/utils/classNames';
import styles from './Chevron.module.css';

/** Points down when closed and up when open. Without `open`, it follows the native `<details>` whose `<summary>` contains it, or the `<select>` right before it. */
export default function Chevron({open, className}: {open?: boolean; className?: string}) {
    return (
        <svg viewBox="0 0 16 16" className={cx(styles.chevron, className)} data-open={open} aria-hidden="true">
            <path d="M2 5.3 L6.4 9.7 Q8 11.3 9.6 9.7 L14 5.3" />
        </svg>
    );
}
