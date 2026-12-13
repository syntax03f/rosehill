// Central site settings. Edit here; pages and footer read from this file.
export const site = {
	name: 'Rose Hill Heritage Foundation',
	shortName: 'Rose Hill Heritage',
	tagline: 'Preserving the history and heritage of Rose Hill.',
	email: 'info@rosehillheritagefoundation.org',
	// Time zone used to display event times. Placeholder: confirm with the foundation.
	timeZone: 'America/New_York',
	// Leave a URL empty until the account exists; empty links are not rendered.
	social: {
		facebook: '',
		instagram: '',
		youtube: '',
	},
	// MailerLite embedded signup form. Fill both values to switch the signup
	// form on: accountId from Integrations > Developer API (universal snippet),
	// formId from Sites > Forms > Embedded forms (the data-form value).
	newsletter: {
		accountId: '',
		formId: '',
		// Fallback if embedded forms are unavailable: the public URL of a
		// MailerLite landing page with a signup form. Used only when the
		// embed values above are empty.
		signupUrl: 'https://preview.mailerlite.io/forms/2865072/206704086067709762/share',
	},
};

export const nav = [
	{ href: '/', label: 'Home' },
	{ href: '/about/', label: 'About' },
	{ href: '/events/', label: 'Events' },
	{ href: '/preservation/', label: 'Preservation' },
	{ href: '/gallery/', label: 'Gallery' },
	{ href: '/news/', label: 'News' },
	{ href: '/volunteer/', label: 'Volunteer' },
	{ href: '/contact/', label: 'Contact' },
];
