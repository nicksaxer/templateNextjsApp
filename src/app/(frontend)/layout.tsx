import type { Metadata } from 'next';
import { config } from '@fortawesome/fontawesome-svg-core';
import { appConfig } from '@backend/config/app.config';
import VersionFooter from '@frontend/layout/VersionFooter';
import { AlertHost } from '@frontend/library/elements/Alert';
import InlineScript from '@frontend/library/elements/InlineScript';
import { defaultTheme, themeScript } from '@frontend/utils/prefs';
import '@fortawesome/fontawesome-svg-core/styles.css';
import '@fontsource-variable/rubik';
import './globals.css';

config.autoAddCss = false;

export const metadata: Metadata = {
    title: {default: appConfig.name, template: `%s · ${appConfig.name}`},
    description: appConfig.description,
    robots: {index: false, follow: false},
    icons: {icon: '/favicon.ico'}
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
    return (
        <html lang="en" data-theme={defaultTheme} data-palette="guildmarket" data-scroll-behavior="smooth" suppressHydrationWarning>
            <head>
                <InlineScript code={themeScript} />
            </head>
            <body>
                <a href="#main" className="skipLink">Skip to content</a>
                <main id="main">{children}</main>
                <VersionFooter />
                <AlertHost />
            </body>
        </html>
    );
}
