import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Images are uploaded to src/assets/uploads by the CMS and referenced with a
// relative path, so Astro can resize and compress them at build time.

const events = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			endDate: z.coerce.date().optional(),
			location: z.string().optional(),
			summary: z.string(),
			image: image().optional(),
			imageAlt: z.string().optional(),
		}),
});

const news = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			summary: z.string(),
			image: image().optional(),
			imageAlt: z.string().optional(),
		}),
});

const preservation = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/preservation' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			status: z.enum(['planned', 'in-progress', 'completed']).default('planned'),
			image: image().optional(),
			imageAlt: z.string().optional(),
		}),
});

const gallery = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			image: image(),
			imageAlt: z.string(),
			caption: z.string().optional(),
		}),
});

export const collections = { events, news, preservation, gallery };
