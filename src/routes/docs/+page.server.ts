import { error } from '@sveltejs/kit';
import type { EntryGenerator } from './$types';
import { getPageBySlug, getEntries } from '@sdl/doc-gen';
import path from 'path';

export const prerender = true;

