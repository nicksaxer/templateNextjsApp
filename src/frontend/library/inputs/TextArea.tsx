'use client';

import { type ComponentPropsWithoutRef, useId } from 'react';
import Field, { type FieldOptions } from './Field';
import describedBy from '@frontend/utils/ariaDescribedBy';
import useFieldValidation from '@frontend/utils/useFieldValidation';
import styles from './Field.module.css';

export default function TextArea({label, grey, hint, error, id, className, onChange, onInvalid, ...props}: ComponentPropsWithoutRef<'textarea'> & FieldOptions) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const {validationError, handleInvalid, handleChange} = useFieldValidation(label);
    const shownError = validationError || error;
    return (
        <Field inputId={inputId} label={label} grey={grey} hint={hint} error={shownError} className={className}>
            <textarea rows={3} {...props} onChange={event => {onChange?.(event); handleChange(event);}} onInvalid={event => {onInvalid?.(event); handleInvalid(event);}} id={inputId} className={styles.input} aria-invalid={shownError ? true : props['aria-invalid']} aria-describedby={describedBy(inputId, hint, shownError, props['aria-describedby'])} />
        </Field>
    );
}
