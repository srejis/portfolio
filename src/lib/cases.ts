import { getCollection, type CollectionEntry } from 'astro:content';
import { sitePath } from './paths';

export type CaseEntry = CollectionEntry<'cases'>;

export function caseKey({ data }: CaseEntry) {
  return `${data.category}/${data.slug}`;
}

export function casePath(entry: CaseEntry) {
  return sitePath(`${caseKey(entry)}/`);
}

export async function getVisibleCases() {
  const entries = await getCollection('cases');
  const seen = new Set<string>();
  for (const entry of entries) {
    const key = caseKey(entry);
    if (seen.has(key)) throw new Error(`Duplicate case route: ${key}`);
    seen.add(key);
  }
  return entries.sort((first, second) => Number(first.data.draft) - Number(second.data.draft)
    || first.data.title.localeCompare(second.data.title, 'ko'));
}
