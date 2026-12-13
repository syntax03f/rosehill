import type { ImageMetadata } from 'astro';

// All CMS uploads. Content files only store a path string; it is matched to a
// real file here by file name, so a missing or oddly formed path (for example
// an old "/uploads/..." value) never fails the build. The entry just shows
// without its image.
const uploads = import.meta.glob<{ default: ImageMetadata }>(
	'/src/assets/uploads/*.{png,jpg,jpeg,gif,webp,avif,svg}',
	{ eager: true },
);

const byName = new Map(
	Object.entries(uploads).map(([path, mod]) => [
		path.split('/').pop()!.toLowerCase(),
		mod.default,
	]),
);

export function resolveImage(path?: string): ImageMetadata | undefined {
	if (!path) return undefined;
	const name = path.split(/[\\/]/).pop()?.toLowerCase();
	const image = name ? byName.get(name) : undefined;
	if (path && !image) {
		console.warn(`[images] Skipping missing image: ${path}`);
	}
	return image;
}
