// Central site settings. Edit here; pages and footer read from this file.
export const site = {
	name: 'Rose Hill Heritage Foundation',
	shortName: 'Rose Hill Heritage',
	tagline: 'Preserving the history and heritage of Rose Hill.',
	email: 'info@rosehillheritagefoundation.org',
	// Default preview image for shared links (Facebook, X, text messages).
	// Put a 1200x630 PNG or JPG in /public and enter its path, e.g. '/share.jpg'.
	// Pages with their own photo use that photo instead.
	shareImage: '/share.png',
	// Postal address of Rose Hill Baptist Church (from its public listing).
	address: {
		street: '2421 Rose Hill Church Ln',
		city: 'Charlottesville',
		state: 'VA',
		zip: '22902',
	},
	// Time zone used to display event times (confirmed: East coast).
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

// Stripe Payment Links for the Donate page. Paste each link here once it exists
// (leave empty until then; the Donate page and menu item stay hidden/neutral).
// Do not add any tax-deductibility wording until the foundation is registered.
export const donate = {
	oneTime: '',
	monthly: '',
};

export const nav = [
	{ href: '/', label: 'Home' },
	{ href: '/about/', label: 'About' },
	{ href: '/events/', label: 'Events' },
	{ href: '/preservation/', label: 'Preservation' },
	{ href: '/gallery/', label: 'Gallery' },
	{ href: '/news/', label: 'News' },
	{ href: '/volunteer/', label: 'Volunteer' },
	...(donate.oneTime || donate.monthly ? [{ href: '/donate/', label: 'Donate' }] : []),
	{ href: '/contact/', label: 'Contact' },
];
