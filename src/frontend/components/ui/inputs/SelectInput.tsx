'use client';

import { type ComponentPropsWithoutRef, useId, useLayoutEffect, useRef } from 'react';
import Chevron from '@frontend/components/ui/elements/Chevron';
import Field, { type FieldOptions } from './Field';
import describedBy from '@frontend/utils/ariaDescribedBy';
import cx from '@frontend/utils/classNames';
import styles from './SelectInput.module.css';

interface SelectInputProps extends Omit<ComponentPropsWithoutRef<'select'>, 'multiple' | 'size' | 'value' | 'defaultValue'>, FieldOptions {
    value?: string | number;
    defaultValue?: string | number;
}

export default function SelectInput({label, grey, hint, error, id, className, children, value, defaultValue, ...props}: SelectInputProps) {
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
        <Field inputId={inputId} label={label} grey={grey} hint={hint} error={error} className={className}>
            <select {...props} ref={ref} id={inputId} className={cx(styles.input, grey && styles.grey)} aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy(inputId, hint, error, props['aria-describedby'])} value={value} defaultValue={value === undefined ? defaultValue : undefined}>{children}</select>
            <Chevron className={cx(styles.chevron, grey && styles.grey)} />
        </Field>
    );
}
