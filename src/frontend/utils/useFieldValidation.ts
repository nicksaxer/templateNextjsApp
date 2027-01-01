import { type ChangeEvent, type InvalidEvent, useEffect, useState } from 'react';
import validationMessage, { type FieldElement } from './validationMessage';

/**
 * Shows failed native validation as the field's own error instead of the browser's popup. Every labelled input has to use it: the
 * browser focuses the first field that still relies on its popup, even if another invalid one comes before it.
 */
export default function useFieldValidation(label: string, invalidMessage?: string) {
    const [validationError, setValidationError] = useState('');

    // The page stays mounted while hidden, so an old message would still be there when coming back.
    useEffect(() => () => setValidationError(''), []);

    function handleInvalid(event: InvalidEvent<FieldElement>) {
        // Replaces the browser's popup, which would also have focused the first invalid field.
        event.preventDefault();
        const input = event.currentTarget;
        if (!validationError) {input.form?.addEventListener('reset', () => setValidationError(''), {once: true});}
        setValidationError(validationMessage(input, label, invalidMessage));
        if (input.form?.querySelector('input:invalid, select:invalid, textarea:invalid') === input) {input.focus();}
    }

    function handleChange(event: ChangeEvent<FieldElement>) {
        if (validationError) {setValidationError(validationMessage(event.currentTarget, label, invalidMessage));}
    }

    return {validationError, handleInvalid, handleChange};
}
