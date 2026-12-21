'use server';

import { createProjectDraft, getProjectMail } from '@backend/services/example';
import { renderMail } from '@backend/services/system';
import type { ActionResult, ProjectPreview } from '@backend/types';
import { getRequiredString, getOptionalString, getCheckbox, sendActionError } from '@backend/utils';

export async function previewProjectAction(_previousState: ActionResult<ProjectPreview> | null, formData: FormData): Promise<ActionResult<ProjectPreview>> {
    try {
        const project = await createProjectDraft({
            name: getRequiredString(formData, 'name', 'Project name'),
            email: getRequiredString(formData, 'email', 'Email'),
            plan: getRequiredString(formData, 'plan', 'Plan'),
            seats: Number(getRequiredString(formData, 'seats', 'People')),
            notes: getOptionalString(formData, 'notes', 'Note'),
            updates: getCheckbox(formData, 'updates')
        });
        const mail = await renderMail(getProjectMail(project));
        return {success: true, data: {project, mail}, message: 'Your project preview is ready.'};
    }
    catch (error) {
        return sendActionError(error);
    }
}
