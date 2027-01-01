'use client';

import { useSyncExternalStore } from 'react';
import { defaultTheme, type Theme } from './prefs';

function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {attributeFilter: ['data-theme']});
    return () => observer.disconnect();
}

function getSnapshot(): Theme {
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

/** The theme on the document is the only source of truth, whether the saved cookie or `setTheme` put it there. */
export default function useTheme(): Theme {
    return useSyncExternalStore(subscribe, getSnapshot, () => defaultTheme);
}
