export type Theme = 'light' | 'dark';

export const defaultTheme: Theme = 'dark';

/** Applies the saved theme before the first paint, because prerendered pages can't know the visitor's cookie. */
export const themeScript = `if (/(^|; )theme=light(;|$)/.test(document.cookie)) {document.documentElement.dataset.theme = 'light';}`;

export function setTheme(theme: Theme): void {
    document.documentElement.dataset.theme = theme;
    document.cookie = `theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
}
