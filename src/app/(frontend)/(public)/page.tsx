import { getShowcase } from '@backend/queries/example';
import Container from '@frontend/layout/Container';
import { AppearanceExamples, ButtonsShowcase, FeedbackShowcase, InputsShowcase, MailGallery, MotionShowcase, ProjectForm } from '@frontend/modules/Showcase';
import styles from './page.module.css';

export default async function HomePage() {
    const {plans, mails} = await getShowcase();
    return (
        <Container>
            <h1 className={styles.title}>Component library</h1>
            <AppearanceExamples />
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
            <section id="server-example" className={styles.section}>
                <h2>Form validation</h2>
                <ProjectForm plans={plans} />
            </section>
            <section id="mail" className={styles.section}>
                <h2>Mail templates</h2>
                <MailGallery mails={mails} />
            </section>
        </Container>
    );
}
