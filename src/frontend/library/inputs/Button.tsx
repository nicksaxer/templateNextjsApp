import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleNotch } from '@fortawesome/free-solid-svg-icons';
import cx from '@frontend/utils/classNames';
import styles from './Button.module.css';

interface ButtonLook {
    icon?: IconDefinition;
    filled?: boolean;
    wide?: boolean;
    simple?: boolean;
    danger?: boolean;
}

// Icon-only buttons have no visible text, so the type requires a name for screen readers.
export type ButtonAppearance = ButtonLook & ({iconOnly: true; 'aria-label': string} | {iconOnly?: false});

export function buttonClassName({filled, wide, simple, iconOnly, danger}: Omit<ButtonLook, 'icon'> & {iconOnly?: boolean}, className?: string): string {
    return cx(styles.button, filled && styles.filled, wide && styles.wide, simple && styles.buttonSimple, iconOnly && styles.iconOnly, danger && styles.danger, className);
}

export function ButtonContent({icon, iconOnly, pending, children}: {icon?: IconDefinition; iconOnly?: boolean; pending?: boolean; children?: ReactNode}) {
    return (
        <>
            {pending ? <span className={styles.pending}><FontAwesomeIcon icon={faCircleNotch} aria-hidden="true" /></span> : icon && <FontAwesomeIcon icon={icon} className={styles.icon} aria-hidden="true" />}
            {iconOnly ? children : <span className={styles.children}>{children}</span>}
        </>
    );
}

// Runs an action. Use `LinkButton` for navigation.
export default function Button({icon, filled, wide, simple, iconOnly, danger, children, className, type = 'button', pending, disabled, ...props}: ComponentPropsWithoutRef<'button'> & ButtonAppearance & {pending?: boolean}) {
    return (
        <button {...props} type={type} disabled={disabled || pending} aria-busy={pending || undefined} className={buttonClassName({filled, wide, simple, iconOnly, danger}, className)}>
            <ButtonContent icon={icon} iconOnly={iconOnly} pending={pending}>{children}</ButtonContent>
        </button>
    );
}
