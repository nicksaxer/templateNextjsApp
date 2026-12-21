import { faSignsPost } from '@fortawesome/free-solid-svg-icons';
import Container from '@frontend/components/layout/Container';
import EmptyState from '@frontend/components/ui/elements/EmptyState';
import LinkButton from '@frontend/components/ui/inputs/LinkButton';

export default function NotFound() {
    return (
        <Container>
            <EmptyState title="Page not found" icon={faSignsPost} action={<LinkButton href="/">Back to component library</LinkButton>}>
                This page does not exist.
            </EmptyState>
        </Container>
    );
}
