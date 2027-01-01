import styles from './Steps.module.css';

/** Shows how far a task with several steps has come. `current` starts at 1. */
export default function Steps({labels, current}: {labels: string[]; current: number}) {
    return (
        <ol className={styles.steps}>
            {labels.map((label, index) => <li key={label} data-reached={index < current} aria-current={index + 1 === current ? 'step' : undefined}>{label}</li>)}
        </ol>
    );
}
