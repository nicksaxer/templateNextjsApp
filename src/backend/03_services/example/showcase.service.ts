import 'server-only';
import { renderMail } from '@backend/services/system';
import { createProjectDraft, getExamplePlans, getProjectMail } from './project.service';

export async function createShowcase() {
    const project = await createProjectDraft({name: 'Sunday Studio', email: 'alex@example.com', plan: 'studio', seats: 3, notes: 'We start with the spring collection and add the rest of the team in May.', updates: true});
    const mails = await Promise.all([
        renderMail({type: 'welcome', name: 'Alex', url: 'https://example.com'}),
        renderMail(getProjectMail(project))
    ]);
    return {plans: getExamplePlans(), mails};
}
