import test from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import delay from '@frontend/utils/delay';
import { formatDate } from '@frontend/utils/format';
import { defaultTheme, themeScript } from '@frontend/utils/prefs';

test('delay supports cancellation before and during a pending operation', async () => {
    const controller = new AbortController();
    const pending = delay(60_000, controller.signal);
    controller.abort(new Error('Cancelled'));
    await assert.rejects(pending, /Cancelled/);
    await assert.rejects(delay(60_000, controller.signal), /Cancelled/);
});

test('date formatting is deterministic across server and browser timezones', () => {
    assert.equal(formatDate('2026-11-05T23:59:59Z'), formatDate('2026-11-05T00:00:00Z'));
});

test('a saved light theme is respected and missing or invalid preferences default to dark', () => {
    const themeFor = (cookie: string) => {
        const dataset = {theme: defaultTheme};
        runInNewContext(themeScript, {document: {cookie, documentElement: {dataset}}});
        return dataset.theme;
    };
    assert.equal(themeFor('theme=light'), 'light');
    assert.equal(themeFor('a=b; theme=light; c=d'), 'light');
    for (const cookie of ['', 'theme=dark', 'theme=sepia', 'theme=lightish', 'other-theme=light']) {assert.equal(themeFor(cookie), 'dark');}
});
