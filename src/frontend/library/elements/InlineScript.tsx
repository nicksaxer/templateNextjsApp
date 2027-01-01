/**
 * Runs `code` while the browser parses the prerendered HTML, so it can correct it before the first paint.
 * It doesn't run when navigating between pages, where components read the browser's values themselves.
 */
export default function InlineScript({code}: {code: string}) {
    // React warns about scripts it renders in the browser, because they never run. Plain text avoids that.
    return <script type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'} suppressHydrationWarning dangerouslySetInnerHTML={{__html: code}} />;
}
