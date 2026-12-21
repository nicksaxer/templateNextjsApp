'use client';

import { type ReactNode, useId, useLayoutEffect, useRef } from 'react';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import Button from '../inputs/Button';
import styles from './Dialog.module.css';

// A modal for forms. Notices and confirmations use `showAlert`/`showConfirm` instead.
// Render it while open and unmount it to close; Escape and the close button call `onClose`.
export default function Dialog({title, onClose, children}: {title: string; onClose: () => void; children: ReactNode}) {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    useLayoutEffect(() => {
        const dialog = ref.current;
        if (!dialog) {return;}
        dialog.showModal();
        // Closing before the node is removed lets the browser return focus to the trigger.
        return () => dialog.close();
    }, []);

    return (
        <dialog ref={ref} className={styles.dialog} aria-labelledby={titleId} onCancel={event => {event.preventDefault(); onClose();}}>
            <header className={styles.header}>
                <h2 id={titleId}>{title}</h2>
                <Button simple iconOnly icon={faXmark} aria-label="Close" onClick={onClose} />
            </header>
            {children}
        </dialog>
    );
}
