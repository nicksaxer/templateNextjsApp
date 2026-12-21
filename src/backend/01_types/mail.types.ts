export type MailValues =
    | {type: 'welcome'; name: string; url: string}
    | {type: 'project'; name: string; plan: string; seats: number; price: string; total: string; notes: string};

export interface RenderedMail {
    subject: string;
    /** Shown after the subject in inbox lists. */
    preview: string;
    html: string;
    text: string;
}

export type MailDelivery = {success: true} | {success: false; message: string};
