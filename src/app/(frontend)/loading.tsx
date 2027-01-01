import Container from '@frontend/layout/Container';
import LoadingIndicator from '@frontend/library/elements/LoadingIndicator';

export default function Loading() {
    return (
        <Container>
            <LoadingIndicator label="Loading…" />
        </Container>
    );
}
