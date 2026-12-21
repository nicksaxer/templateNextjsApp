import type { ReactNode } from 'react';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faInbox } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import cx from '@frontend/utils/classNames';
import styles from './EmptyState.module.css';

export default function EmptyState({title, children, action, icon = faInbox, className}: {title: string; children?: ReactNode; action?: ReactNode; icon?: IconDefinition; className?: string}) {
    return (
        <div className={cx(styles.empty, className)}>
            <FontAwesomeIcon icon={icon} aria-hidden="true" />
            <h3>{title}</h3>
            {children != null && <p>{children}</p>}
            {action}
        </div>
    );
}
