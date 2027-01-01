'use client';

import { useState } from 'react';
import { faArrowDown, faImage, faTrashCan } from '@fortawesome/free-solid-svg-icons';
import Button from '@frontend/library/inputs/Button';
import CopyButton from '@frontend/library/inputs/CopyButton';
import LinkButton from '@frontend/library/inputs/LinkButton';
import styles from './Showcase.module.css';

export default function ButtonsShowcase() {
    const [clicks, setClicks] = useState(0);
    return (
        <>
            <div className={styles.buttonRow}>
                <Button onClick={() => setClicks(value => value + 1)}>Default</Button>
                <Button filled onClick={() => setClicks(value => value + 1)}>Filled</Button>
                <Button simple onClick={() => setClicks(value => value + 1)}>Simple</Button>
                <Button simple filled onClick={() => setClicks(value => value + 1)}>Simple filled</Button>
                <Button icon={faImage} simple onClick={() => setClicks(value => value + 1)}>Simple icon</Button>
                <Button icon={faImage} simple filled onClick={() => setClicks(value => value + 1)}>Simple filled icon</Button>
                <Button icon={faImage} onClick={() => setClicks(value => value + 1)}>Icon</Button>
                <Button iconOnly icon={faImage} aria-label="Icon only" onClick={() => setClicks(value => value + 1)} />
                <Button iconOnly simple icon={faImage} aria-label="Simple icon only" onClick={() => setClicks(value => value + 1)} />
                <Button icon={faTrashCan} danger onClick={() => setClicks(value => value + 1)}>Danger</Button>
                <Button icon={faTrashCan} danger filled onClick={() => setClicks(value => value + 1)}>Danger filled</Button>
                <LinkButton href="#inputs" icon={faArrowDown}>Link button</LinkButton>
                <Button disabled>Disabled</Button>
                <Button pending>Loading...</Button>
                <CopyButton text="Example text" />
            </div>
            <p role="status">Clicked {clicks} times</p>
        </>
    );
}
