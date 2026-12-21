'use client';

import { useEffect, useRef, useState } from 'react';
import type { RenderedMail } from '@backend/types';
import Switch from '@frontend/components/ui/inputs/Switch';
import cx from '@frontend/utils/classNames';
import styles from './MailPreview.module.css';

export default function MailPreview({mail}: {mail: RenderedMail}) {
    const [plainText, setPlainText] = useState(false);
    const [phone, setPhone] = useState(false);
    const [dark, setDark] = useState(false);
    const frameRef = useRef<HTMLIFrameElement>(null);

    // Fit the frame to the email so it never scrolls on its own.
    useEffect(() => {
        const frame = frameRef.current;
        if (!frame) {return;}
        const observer = new ResizeObserver(([entry]) => {
            const height = Math.ceil(entry.contentRect.height);
            if (height) {frame.style.height = `${height}px`;}
        });
        const connect = () => {
            observer.disconnect();
            const body = frame.contentDocument?.body;
            if (body) {observer.observe(body);}
        };
        connect();
        frame.addEventListener('load', connect);
        return () => {
            observer.disconnect();
            frame.removeEventListener('load', connect);
        };
    }, [plainText]);

    return (
        <div className={styles.mail}>
            <div className={styles.controls}>
                <Switch label="Phone width" checked={phone} disabled={plainText} onChange={setPhone} />
                <Switch label="Dark mode" checked={dark} disabled={plainText} onChange={setDark} />
                <Switch label="Plain text" checked={plainText} onChange={setPlainText} />
            </div>
            <p className={styles.subject}>{mail.subject}</p>
            {plainText ? <pre className={styles.text}>{mail.text}</pre> : (
                // `allow-same-origin` only lets the page measure the email; scripts, forms, and links stay blocked.
                // The email's `prefers-color-scheme` follows the frame's own `color-scheme`.
                <iframe ref={frameRef} title={`Email preview: ${mail.subject}`} srcDoc={mail.html} sandbox="allow-same-origin" className={cx(styles.frame, phone && styles.phone)} style={{colorScheme: dark ? 'dark' : 'light'}} />
            )}
        </div>
    );
}
