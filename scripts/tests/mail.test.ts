import test from 'node:test';
import assert from 'node:assert/strict';
import { renderMail } from '@backend/services/system/mail.service';
import { createShowcase } from '@backend/services/example/showcase.service';
import { AppError } from '@backend/utils/error.util';
import { getMailConfig, requiredEnv } from '@backend/config/env.config';

test('mail rendering includes layout and partials and escapes all substituted user content', async () => {
    const mail = await renderMail({type: 'welcome', name: '<img src=x onerror=alert(1)>', url: 'https://example.com/?a=1&b="2"'});
    assert.match(mail.html, /<!doctype html>/);
    assert.match(mail.html, /href="https:\/\/example\.com\/\?a&#x3D;1&amp;b&#x3D;&quot;2&quot;"/);
    assert.match(mail.html, /You received this email because/);
    assert.match(mail.html, /&lt;img/);
    assert.doesNotMatch(mail.html, /<img/);
    assert.doesNotMatch(mail.html, /{{/);
    assert.match(mail.text, /<img/);
    assert.match(mail.text, /\?a=1&b="2"/);
    assert.doesNotMatch(mail.text, /{{/);
    assert.equal(mail.subject, 'Welcome to Component library');
});

test('the gallery receives rendered welcome and project email previews', async () => {
    const {mails} = await createShowcase();
    assert.equal(mails.length, 2);
    assert.match(mails[0].html, /<h1[^>]*>Welcome, <span[^>]*>Alex<\/span>!<\/h1>/);
    assert.match(mails[1].html, /<h1[^>]*>Sunday Studio<\/h1>/);
    for (const body of [mails[1].html, mails[1].text]) {
        assert.match(body, /Studio/);
        assert.match(body, /CHF\s57\.00/);
        assert.match(body, /spring collection/);
    }
});

test('unknown template names cannot traverse the filesystem', async () => {
    // Runtime callers can still violate TypeScript's contract.
    const payload = JSON.parse('{"type":"../../../../etc/passwd","name":"Alex"}');
    await assert.rejects(renderMail(payload), AppError);
});

test('email links only accept web addresses', async () => {
    for (const url of ['javascript:alert(1)', 'data:text/html,x', '/relative', '']) {await assert.rejects(renderMail({type: 'welcome', name: 'Alex', url}), AppError);}
});

test('configuration is lazy and missing integrations fail clearly', () => {
    assert.throws(() => requiredEnv('TEST_MISSING_SETTING'), AppError);
    process.env.TEST_CONFIG_SECRET = ' a secret with spaces ';
    try {assert.equal(requiredEnv('TEST_CONFIG_SECRET'), ' a secret with spaces ');}
    finally {delete process.env.TEST_CONFIG_SECRET;}
    const previous = process.env.SMTP_PORT;
    try {
        process.env.SMTP_PORT = 'invalid';
        assert.throws(getMailConfig, AppError);
    }
    finally {
        if (previous === undefined) {delete process.env.SMTP_PORT;}
        else {process.env.SMTP_PORT = previous;}
    }
});
