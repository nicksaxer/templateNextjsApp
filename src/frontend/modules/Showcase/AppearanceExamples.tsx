'use client';

import { useState } from 'react';
import Button from '@frontend/library/inputs/Button';
import Switch from '@frontend/library/inputs/Switch';
import InlineScript from '@frontend/library/elements/InlineScript';
import { setTheme } from '@frontend/utils/prefs';
import useTheme from '@frontend/utils/useTheme';
import styles from './Showcase.module.css';

/** The prerendered switch shows the default theme, so this corrects it before the first paint. */
const switchScript = `document.currentScript.previousElementSibling.querySelector('input').checked = document.documentElement.dataset.theme !== 'light';`;

export default function AppearanceExamples() {
    const theme = useTheme();
    const [palette, setPalette] = useState('guildmarket');
    function choosePalette(value: string) {
        document.documentElement.dataset.palette = value;
        setPalette(value);
    }
    return (
        <div className={styles.buttonRow}>
            <Button simple filled={palette === 'seppos'} aria-pressed={palette === 'seppos'} onClick={() => choosePalette('seppos')}>SeppOS</Button>
            <Button simple filled={palette === 'guildmarket'} aria-pressed={palette === 'guildmarket'} onClick={() => choosePalette('guildmarket')}>GuildMarket</Button>
            <Switch label="Dark mode" checked={theme === 'dark'} onChange={checked => setTheme(checked ? 'dark' : 'light')} />
            <InlineScript code={switchScript} />
        </div>
    );
}
