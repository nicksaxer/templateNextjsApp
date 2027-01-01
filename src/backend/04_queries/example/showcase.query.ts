import 'server-only';
import { cacheLife } from 'next/cache';
import { createShowcase } from '@backend/services/example';

/** The same for every visitor and only changed by a deploy, so it becomes part of the prerendered page. */
export async function getShowcase() {
    'use cache';
    cacheLife('max');
    return createShowcase();
}
