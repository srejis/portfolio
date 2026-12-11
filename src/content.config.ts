import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { competencyIds, domainIds } from './data/domains';

import { strengthIds } from './data/strengths';

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const evidence = z.object({
  label: text,
  href: z.string().trim().regex(/^(?:https?:\/\/[^\s]+|\/(?!\/)[^\s]*)$/),
});

const caseFiles = glob({
  base: './src/content/cases',
  pattern: '**/*.{md,mdx}',
  generateId: ({ entry }) => entry,
});

const cases = defineCollection({
  loader: {
    name: 'portfolio-cases',
    async load(context) {
      await caseFiles.load(context);
      if (!context.watcher) {
        // Exclude unpublished entries before Astro creates its asset and module manifests.
        for (const [id, entry] of context.store.entries()) {
          if (entry.data.draft) context.store.delete(id);
        }
      }
    },
  },
  schema: z.object({
    title: text,
    category: z.enum(domainIds),
    slug,
    subtitle: text.optional(),
    summary: text.optional(),
    cover: z.object({
      images: z.array(z.object({ file: text, label: text, preview: text.optional() })).min(1),
      thumbnail: text,
      title: text,
      caption: text,
      sources: z.array(evidence).default([]),
    }).optional(),
    problem: text.optional(),
    contribution: text.optional(),
    outcome: text.optional(),
    role: text.optional(),
    period: text.optional(),
    status: text.optional(),
    stack: z.array(text).default([]),
    strengthIds: z.array(z.enum(strengthIds)).default([]),
    strengthLabels: z.array(text).optional(),
    example: z.boolean().default(false),
    competencies: z.array(z.enum(competencyIds)).default([]),
    evidence: z.array(evidence).default([]),
    relatedCases: z.array(z.templateLiteral([z.enum(domainIds), '/', slug])).default([]),
    draft: z.boolean().default(true),
  }),
});

export const collections = { cases };
