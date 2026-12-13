import { site } from '../data/site';

const tz = site.timeZone;

export const formatDate = (d: Date) =>
	d.toLocaleDateString('en-US', {
		dateStyle: 'long',
		timeZone: tz,
	});

export const formatDateTime = (d: Date) =>
	d.toLocaleString('en-US', {
		dateStyle: 'full',
		timeStyle: 'short',
		timeZone: tz,
	});

// ISO string for the <time datetime> attribute.
export const iso = (d: Date) => d.toISOString();

// An event is "past" once its end (or start, if no end) has passed at build time.
export const eventEnd = (e: { data: { date: Date; endDate?: Date } }) =>
	e.data.endDate ?? e.data.date;

export const statusLabels: Record<string, string> = {
	planned: 'Planned',
	'in-progress': 'In progress',
	completed: 'Completed',
};
