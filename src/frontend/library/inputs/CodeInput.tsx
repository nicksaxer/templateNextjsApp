'use client';

import { type ChangeEvent, type ComponentPropsWithoutRef, type KeyboardEvent, type Ref, useState } from 'react';
import cx from '@frontend/utils/classNames';
import styles from './CodeInput.module.css';

interface CodeInputProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'value' | 'defaultValue' | 'maxLength' | 'pattern' | 'onChange'> {
    value: string;
    onChange: (value: string) => void;
    length?: number;
    inputRef?: Ref<HTMLInputElement>;
}

function onlyDigits(text: string): string {
    return text.replace(/\D/g, '');
}

/** A one-time code shown as a row of boxes. One invisible input lies on top of them, so pasting and autofill work as in any other field. */
export default function CodeInput({value, onChange, length = 6, inputRef, className, ...props}: CodeInputProps) {
    const [caretPosition, setCaretPosition] = useState(0);
    const activeIndex = Math.min(caretPosition, value.length, length - 1);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const input = event.currentTarget;
        const digits = onlyDigits(input.value).slice(0, length);
        setCaretPosition(Math.min(onlyDigits(input.value.slice(0, input.selectionStart ?? undefined)).length, digits.length));
        // Typing after the last box changes nothing, and must not submit a complete code again.
        if (digits !== value) {onChange(digits);}
    }

    // Moves the caret by hand because the active box has to follow it right away.
    function moveCaret(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {return;}
        if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) {return;}
        event.preventDefault();

        const input = event.currentTarget;
        const start = input.selectionStart ?? 0;
        const end = input.selectionEnd ?? start;
        const step = start === end ? 1 : 0;
        const position = event.key === 'ArrowLeft' ? Math.max(0, start - step) : Math.min(input.value.length, end + step);
        input.setSelectionRange(position, position);
        setCaretPosition(position);
    }

    return (
        // Without `maxLength`, which would cut a pasted "123 456" before its space is removed.
        <div className={cx(styles.wrapper, className)}>
            <input {...props} ref={inputRef} className={styles.input} type="text" inputMode="numeric" autoComplete="one-time-code" pattern={`[0-9]{${length}}`} value={value} onChange={handleChange} onKeyDown={moveCaret} onSelect={event => setCaretPosition(event.currentTarget.selectionStart ?? 0)} />
            <div className={styles.boxes} style={{gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))`}} aria-hidden="true">
                {Array.from({length}, (_, index) => (
                    <span key={index} className={cx(styles.box, index === activeIndex && styles.active, !!value[index] && styles.filled)}>{value[index]}</span>
                ))}
            </div>
        </div>
    );
}
