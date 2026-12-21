import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import handlebars from 'handlebars';
import nodemailer from 'nodemailer';
import { appConfig } from '@backend/config/app.config';
import { getMailConfig } from '@backend/config/env.config';
import type { MailValues, RenderedMail, MailDelivery } from '@backend/types';
import { AppError } from '@backend/utils/error.util';
import { isEmail } from '@backend/utils/validation.util';

const templateRoot = path.join(process.cwd(), 'src/backend/07_mailtemplates');
const templateNames: readonly string[] = ['welcome', 'project'] satisfies MailValues['type'][];
const partialFiles = {base: 'base.html', header: 'components/header.html', footer: 'components/footer.html', heading: 'components/heading.html', button: 'components/button.html', row: 'components/row.html'};

function readTemplate(file: string): Promise<string> {
    return readFile(path.join(templateRoot, file), 'utf8');
}

function describeMail(values: MailValues): {subject: string; preview: string; reason: string} {
    if (values.type === 'welcome') {
        return {
            subject: `Welcome to ${appConfig.name}`,
            preview: 'Your account is ready. Sign in and start your first project.',
            reason: 'You received this email because an account was created with this address. If that was not you, you can ignore it.'
        };
    }
    return {
        subject: `${values.name}: project summary`,
        preview: `${values.plan} plan for ${values.seats} ${values.seats === 1 ? 'person' : 'people'}, ${values.total} per month.`,
        reason: 'You received this email because you submitted a project.'
    };
}

export async function renderMail(values: MailValues): Promise<RenderedMail> {
    if (!templateNames.includes(values.type)) {throw new AppError(400, 'Unknown email template.');}
    // Escaping doesn't neutralize schemes such as `javascript:`.
    if ('url' in values && !/^https?:\/\//i.test(values.url)) {throw new AppError(400, 'Email links must use http or https.');}
    const [html, text, ...partials] = await Promise.all([`templates/${values.type}.html`, `templates/${values.type}.txt`, ...Object.values(partialFiles)].map(readTemplate));
    const {subject, preview, reason} = describeMail(values);
    const context = {...values, subject, preview, reason, appName: appConfig.name};
    const options = {partials: Object.fromEntries(Object.keys(partialFiles).map((name, index) => [name, partials[index]]))};
    return {
        subject,
        preview,
        html: handlebars.compile(html)(context, options),
        // Plain text has no markup to protect, so escaping would only show entities to the reader.
        text: `${handlebars.compile(text, {noEscape: true})(context, options).trim()}\n\n${reason}\n`
    };
}

// Server integrations call this deliberately. No public action exposes SMTP delivery.
export async function sendMail(recipient: string, values: MailValues): Promise<void> {
    if (!isEmail(recipient)) {throw new AppError(400, 'Invalid recipient.');}
    const {from, ...config} = getMailConfig();
    const {subject, html, text} = await renderMail(values);
    await nodemailer.createTransport(config).sendMail({from, to: recipient, subject, html, text});
}

export async function trySendEmail(recipient: string, values: MailValues): Promise<MailDelivery> {
    try {
        await sendMail(recipient, values);
        return {success: true};
    }
    catch {
        console.error('MAIL DELIVERY FAILED');
        return {success: false, message: 'The notification could not be delivered.'};
    }
}
