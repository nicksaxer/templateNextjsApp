'use client';

import { type ReactNode, useId, useState } from 'react';
import SlideDown from '../animations/SlideDown';
import Chevron from './Chevron';
import cx from '@frontend/utils/classNames';
import styles from './Accordion.module.css';

export default function Accordion({title, children, defaultOpen = false, className}: {title: string; children: ReactNode; defaultOpen?: boolean; className?: string}) {
    const [open, setOpen] = useState(defaultOpen);
    const id = useId();
    return (
        <div className={cx(styles.accordion, className)}>
            <h3>
                <button type="button" id={`${id}-trigger`} aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen(value => !value)}>
                    {title}
                    <Chevron open={open} />
                </button>
            </h3>
            <SlideDown id={`${id}-panel`} role="region" aria-labelledby={`${id}-trigger`} open={open}>
                <div className={styles.accordionBody}>{children}</div>
            </SlideDown>
        </div>
    );
}
