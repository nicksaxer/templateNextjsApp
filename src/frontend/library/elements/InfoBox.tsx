'use client';

import { type ComponentPropsWithoutRef, useId } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleQuestion } from '@fortawesome/free-regular-svg-icons';
import cx from '@frontend/utils/classNames';
import styles from './InfoBox.module.css';

export default function InfoBox({children, className, ...props}: ComponentPropsWithoutRef<'span'>) {
    const id = useId();

    return (
        <span {...props} className={cx(styles.infoBox, className)}>
            <button type="button" className={styles.trigger} aria-label="More information" aria-describedby={id}>
                <FontAwesomeIcon icon={faCircleQuestion} aria-hidden="true" />
            </button>
            <span id={id} className={styles.text} role="tooltip">{children}</span>
        </span>
    );
}
