import { faSignsPost } from '@fortawesome/free-solid-svg-icons';
import Container from '@frontend/layout/Container';
import EmptyState from '@frontend/library/elements/EmptyState';
import LinkButton from '@frontend/library/inputs/LinkButton';

export default function NotFound() {
    return (
        <Container>
            <EmptyState title="Page not found" icon={faSignsPost} action={<LinkButton href="/">Back to component library</LinkButton>}>
                This page does not exist.
            </EmptyState>
        </Container>
    );
}
