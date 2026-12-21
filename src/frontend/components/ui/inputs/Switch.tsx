'use client';

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import cx from '@frontend/utils/classNames';
import styles from './Switch.module.css';

interface SwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'role' | 'checked' | 'defaultChecked' | 'onChange'> {
    label: ReactNode;
    checked: boolean;
    onChange: (checked: boolean) => void;
}

export default function Switch({label, onChange, className, ...props}: SwitchProps) {
    return (
        <label className={cx(styles.switch, className)}>
            <input {...props} type="checkbox" role="switch" onChange={event => onChange(event.target.checked)} />
            <span className={styles.track} aria-hidden="true" />
            <span>{label}</span>
        </label>
    );
}
