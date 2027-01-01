'use client';

import { useState } from 'react';
import type { RenderedMail } from '@backend/types';
import MailPreview from './MailPreview';
import styles from './MailGallery.module.css';

export default function MailGallery({mails}: {mails: RenderedMail[]}) {
    const [selected, setSelected] = useState(0);
    return (
        <div className={styles.gallery}>
            <div role="group" aria-label="Choose an email" className={styles.inbox}>
                {mails.map((mail, index) => (
                    <button key={mail.subject} type="button" aria-pressed={index === selected} className={styles.message} onClick={() => setSelected(index)}>
                        <span className={styles.subject}>{mail.subject}</span>
                        <span className={styles.preview}>{mail.preview}</span>
                    </button>
                ))}
            </div>
            <MailPreview mail={mails[selected]} />
        </div>
    );
}
