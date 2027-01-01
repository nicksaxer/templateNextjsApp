'use client';

import { useState } from 'react';
import { faCheck, faCopy } from '@fortawesome/free-solid-svg-icons';
import { showAlert } from '@frontend/library/elements/Alert';
import Button from './Button';

export default function CopyButton({text}: {text: string}) {
    const [copied, setCopied] = useState(false);

    async function copy() {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
        }
        catch {
            showAlert('error', 'Could not copy', 'Please select the text and copy it yourself.');
        }
    }

    return <Button simple icon={copied ? faCheck : faCopy} onClick={copy}>{copied ? 'Copied' : 'Copy'}</Button>;
}
