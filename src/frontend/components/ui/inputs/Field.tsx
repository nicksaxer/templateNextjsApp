import type { ReactNode } from 'react';
import ErrorMessage from '../elements/ErrorMessage';
import cx from '@frontend/utils/classNames';
import styles from './Field.module.css';

export interface FieldOptions {
    label: string;
    grey?: boolean;
    hint?: string;
    error?: string;
}

interface FieldProps extends FieldOptions {
    inputId: string;
    small?: boolean;
    inline?: boolean;
    className?: string;
    children: ReactNode;
}

// The moving label, hint, and error shared by all labelled inputs. Pair it with `describedBy` on the control.
export default function Field({inputId, label, grey, hint, error, small, inline, className, children}: FieldProps) {
    return (
        <div className={cx(styles.field, inline && styles.inline, className)}>
            <div className={cx(styles.control, small && styles.small, grey && styles.grey)}>
                <label htmlFor={inputId} className={inline ? styles.inlineLabel : styles.label}>{label}</label>
                {children}
            </div>
            {hint && <p id={`${inputId}-hint`} className={styles.hint}>{hint}</p>}
            <ErrorMessage id={`${inputId}-error`}>{error}</ErrorMessage>
        </div>
    );
}
