'use client';

import { faCloudRain } from '@fortawesome/free-solid-svg-icons';
import Container from '@frontend/layout/Container';
import EmptyState from '@frontend/library/elements/EmptyState';
import Button from '@frontend/library/inputs/Button';

export default function ErrorPage({reset}: {error: Error & {digest?: string}; reset: () => void}) {
    return (
        <Container>
            <EmptyState title="Something went wrong" icon={faCloudRain} action={<Button filled onClick={reset}>Try again</Button>}>
                Please try again.
            </EmptyState>
        </Container>
    );
}
