'use client';

import { type ComponentPropsWithoutRef, type ReactNode, type Ref, useId, useState } from 'react';
import { faEye, faEyeSlash } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Field, { type FieldOptions } from './Field';
import describedBy from '@frontend/utils/ariaDescribedBy';
import cx from '@frontend/utils/classNames';
import fieldStyles from './Field.module.css';
import styles from './TextInput.module.css';

export interface TextInputProps extends ComponentPropsWithoutRef<'input'>, FieldOptions {
    inline?: boolean;
    small?: boolean;
    inputRef?: Ref<HTMLInputElement>;
    endAdornment?: ReactNode;
}

export default function TextInput({label, type = 'text', id, className, disabled, inline, small, grey, inputRef, endAdornment, error, hint, ...props}: TextInputProps) {
    const [showPassword, setShowPassword] = useState(false);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const isPassword = type === 'password';

    return (
        <Field inputId={inputId} label={label} grey={grey} hint={hint} error={error} small={small} inline={inline} className={className}>
            <input {...props} className={cx(styles.input, inline ? styles.inlineInput : fieldStyles.input, isPassword && styles.withToggle, !!endAdornment && styles.withAdornment)} aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy(inputId, hint, error, props['aria-describedby'])} ref={inputRef} id={inputId} type={isPassword && showPassword ? 'text' : type} disabled={disabled} />
            {endAdornment && <div className={styles.adornment}>{endAdornment}</div>}
            {isPassword && (
                <button type="button" className={styles.passwordToggle} disabled={disabled} onClick={() => setShowPassword(visible => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-controls={inputId}>
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} aria-hidden="true" />
                </button>
            )}
        </Field>
    );
}
