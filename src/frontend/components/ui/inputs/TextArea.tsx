'use client';

import { type ComponentPropsWithoutRef, useId } from 'react';
import Field, { type FieldOptions } from './Field';
import describedBy from '@frontend/utils/ariaDescribedBy';
import styles from './Field.module.css';

export default function TextArea({label, grey, hint, error, id, className, ...props}: ComponentPropsWithoutRef<'textarea'> & FieldOptions) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    return (
        <Field inputId={inputId} label={label} grey={grey} hint={hint} error={error} className={className}>
            <textarea rows={3} {...props} id={inputId} className={styles.input} aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy(inputId, hint, error, props['aria-describedby'])} />
        </Field>
    );
}
