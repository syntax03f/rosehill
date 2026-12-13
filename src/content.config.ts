import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Images are uploaded to src/assets/uploads by the CMS and referenced with a
// relative path. src/lib/images.ts turns that path into an optimized image
// at build time, and skips it if the file is missing.

const events = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
	schema: () =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			endDate: z.coerce.date().optional(),
			location: z.string().optional(),
			summary: z.string(),
			image: z.string().optional(),
			imageAlt: z.string().optional(),
		}),
});

const news = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
	schema: () =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			summary: z.string(),
			image: z.string().optional(),
			imageAlt: z.string().optional(),
		}),
});

const preservation = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/preservation' }),
	schema: () =>
		z.object({
			title: z.string(),
			summary: z.string(),
			status: z.enum(['planned', 'in-progress', 'completed']).default('planned'),
			image: z.string().optional(),
			imageAlt: z.string().optional(),
		}),
});

const gallery = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
	schema: () =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			image: z.string(),
			imageAlt: z.string(),
			caption: z.string().optional(),
		}),
});

export const collections = { events, news, preservation, gallery };
