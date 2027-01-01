'use client';

import { type ChangeEvent, type ComponentPropsWithoutRef, type InvalidEvent, type ReactNode, type Ref, useEffect, useId, useState } from 'react';
import { faEye, faEyeSlash } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Field, { type FieldOptions } from './Field';
import describedBy from '@frontend/utils/ariaDescribedBy';
import cx from '@frontend/utils/classNames';
import validationMessage from '@frontend/utils/validationMessage';
import fieldStyles from './Field.module.css';
import styles from './TextInput.module.css';

export interface TextInputProps extends ComponentPropsWithoutRef<'input'>, FieldOptions {
    inline?: boolean;
    small?: boolean;
    inputRef?: Ref<HTMLInputElement>;
    endAdornment?: ReactNode;
    /** Shown when the value breaks a rule, instead of a general text. Say what is allowed. */
    invalidMessage?: string;
}

export default function TextInput({label, type = 'text', id, className, disabled, inline, small, grey, inputRef, endAdornment, invalidMessage, error, hint, onChange, onInvalid, ...props}: TextInputProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [validationError, setValidationError] = useState('');
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const isPassword = type === 'password';
    const shownError = validationError || error;

    // The page stays mounted while hidden, so an old message would still be there when coming back.
    useEffect(() => () => setValidationError(''), []);

    function handleInvalid(event: InvalidEvent<HTMLInputElement>) {
        onInvalid?.(event);
        // Replaces the browser's popup, which would also have focused the first invalid field.
        event.preventDefault();
        const input = event.currentTarget;
        setValidationError(validationMessage(input, label, invalidMessage));
        if (input.form?.querySelector('input:invalid, select:invalid, textarea:invalid') === input) {input.focus();}
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        onChange?.(event);
        if (validationError) {setValidationError(validationMessage(event.currentTarget, label, invalidMessage));}
    }

    return (
        <Field inputId={inputId} label={label} grey={grey} hint={hint} error={shownError} small={small} inline={inline} className={className}>
            <input {...props} className={cx(styles.input, inline ? styles.inlineInput : fieldStyles.input, isPassword && styles.withToggle, !!endAdornment && styles.withAdornment)} aria-invalid={shownError ? true : props['aria-invalid']} aria-describedby={describedBy(inputId, hint, shownError, props['aria-describedby'])} onChange={handleChange} onInvalid={handleInvalid} ref={inputRef} id={inputId} type={isPassword && showPassword ? 'text' : type} disabled={disabled} />
            {endAdornment && <div className={styles.adornment}>{endAdornment}</div>}
            {isPassword && (
                <button type="button" className={cx(styles.passwordToggle, shownError ? styles.error : '')} disabled={disabled} onClick={() => setShowPassword(visible => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-controls={inputId}>
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} aria-hidden="true" />
                </button>
            )}
        </Field>
    );
}
