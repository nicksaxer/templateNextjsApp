'use client';

import { type ComponentPropsWithoutRef, useId, useLayoutEffect, useRef } from 'react';
import Chevron from '@frontend/components/ui/elements/Chevron';
import cx from '@frontend/utils/classNames';
import inputStyles from './TextInput.module.css';
import styles from './SelectInput.module.css';

interface SelectInputProps extends Omit<ComponentPropsWithoutRef<'select'>, 'multiple' | 'size' | 'value' | 'defaultValue'> {
    label: string;
    grey?: boolean;
    value?: string | number;
    defaultValue?: string | number;
}

export default function SelectInput({label, grey, id, className, children, value, defaultValue, ...props}: SelectInputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const ref = useRef<HTMLSelectElement>(null);

    useLayoutEffect(() => {
        if (value === undefined || !ref.current) {return;}
        // Keep native form resets in sync with the current controlled value.
        for (const option of ref.current.options) {
            if (option.defaultSelected !== option.selected) {option.defaultSelected = option.selected;}
        }
    }, [children, value]);

    return (
        <div className={cx(inputStyles.wrapper, styles.wrapper, grey && inputStyles.grey, grey && styles.grey, className)} data-invalid={props['aria-invalid'] === true || props['aria-invalid'] === 'true'}>
            <label htmlFor={inputId} className={inputStyles.label}>{label}</label>
            <select {...props} ref={ref} id={inputId} className={styles.input} value={value} defaultValue={value === undefined ? defaultValue : undefined}>{children}</select>
            <Chevron className={styles.chevron} />
        </div>
    );
}
