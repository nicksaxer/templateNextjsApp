import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { getShowcase } from '@backend/queries/example';
import Container from '@frontend/layout/Container';
import LoadingIndicator from '@frontend/library/elements/LoadingIndicator';
import { AppearanceExamples, ButtonsShowcase, FeedbackShowcase, InputsShowcase, MailGallery, MotionShowcase, ProjectForm } from '@frontend/modules/Showcase';
import { getTheme } from '@frontend/utils/prefs';
import styles from './page.module.css';

export default async function HomePage() {
    const theme = getTheme((await cookies()).get('theme')?.value);
    return (
        <Container>
            <h1 className={styles.title}>Component library</h1>
            <AppearanceExamples initialTheme={theme} />
            <section id="buttons" className={styles.section}>
                <h2>Buttons</h2>
                <ButtonsShowcase />
            </section>
            <section id="inputs" className={styles.section}>
                <h2>Inputs</h2>
                <InputsShowcase />
            </section>
            <section id="feedback" className={styles.section}>
                <h2>UI elements</h2>
                <FeedbackShowcase />
            </section>
            <section id="motion" className={styles.section}>
                <h2>Animations & interactions</h2>
                <MotionShowcase />
            </section>
            <Suspense fallback={<LoadingIndicator />}>
                <ServerExamples />
            </Suspense>
        </Container>
    );
}

/** The only sections that need the query, so the ones above show without waiting for it. */
async function ServerExamples() {
    const {plans, mails} = await getShowcase();
    return (
        <>
            <section id="server-example" className={styles.section}>
                <h2>Form validation</h2>
                <ProjectForm plans={plans} />
            </section>
            <section id="mail" className={styles.section}>
                <h2>Mail templates</h2>
                <MailGallery mails={mails} />
            </section>
        </>
    );
}
