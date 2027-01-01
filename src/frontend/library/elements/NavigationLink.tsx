'use client';

import Link, { useLinkStatus } from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';
import styles from './NavigationLink.module.css';

export interface NavigationLinkProps extends ComponentPropsWithoutRef<'a'> {
    href: string;
    prefetch?: ComponentPropsWithoutRef<typeof Link>['prefetch'];
    showPending?: boolean;
}

function LinkPendingHint() {
    const {pending} = useLinkStatus();
    return <span className={styles.hint} data-pending={pending} aria-hidden="true" />;
}

export default function NavigationLink({href, children, prefetch, showPending = false, ...props}: NavigationLinkProps) {
    if (href.includes('#')) {return <a {...props} href={href}>{children}</a>;}
    return <Link {...props} href={href} prefetch={prefetch}>{children}{showPending && <LinkPendingHint />}</Link>;
}
