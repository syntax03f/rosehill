# Social media setup

A step-by-step checklist for the foundation's Facebook Page, Instagram account
and (optional) YouTube channel. A person has to create these accounts; nobody
else can do it for you. Plan on one sitting for Facebook and Instagram.

## Before you start

- **Use the foundation email**, `info@rosehillheritagefoundation.org`, for every
  account. Never a personal address, so the accounts survive a change of volunteers.
- **Pick one handle** and use it everywhere: `rosehillheritage` (fallback:
  `rosehillheritagefoundation`). Check each platform before committing.
- **Use a password manager** and turn on two-factor authentication (2FA)
  with an authenticator app on every account. Save the recovery codes
  in the same place as the password.
- **Two people hold admin access** on everything (you and your friend), so
  neither of you is a single point of failure.
- Keep the logins out of email and chat. Share them through the password manager.

## Brand assets

Colors (from the website): brown `#4A2C1D`, pink `#E8A0B4`, soft pink `#F6DCE4`,
green `#5D7F5A`, cream `#FBF6F1`. Headings use a serif font (Georgia style).

| Asset | Size | Notes |
| --- | --- | --- |
| Profile picture | 1080 x 1080 px square | Shows as a circle. Keep the logo or church photo centered with margin. |
| Facebook cover | 1640 x 624 px | Keep important content in the middle; mobile crops the sides. |
| YouTube banner | 2560 x 1440 px | Keep text inside the center 1546 x 423 px. |
| Post image | 1080 x 1350 px (portrait) or 1080 x 1080 px | Works on Facebook and Instagram. |
| Stories / Reels | 1080 x 1920 px | Optional. |

Use a real photograph of the church for the cover. Add alt text to every photo.

## Facebook Page

1. Sign in to a personal Facebook account (the person who sets it up). Go to
   **Pages**, then **Create new Page**.
2. Name: **Rose Hill Heritage Foundation**. Category: **Nonprofit Organization**
   (or **Historical Place** if that suits you better).
3. Bio (under 255 characters), for example: "Preserving the history and
   heritage of Rose Hill. Events, restoration updates and stories from our community."
4. Add the profile picture and cover photo from the table above.
5. Fill in **About**: website `https://www.rosehillheritagefoundation.org`, email
   `info@rosehillheritagefoundation.org`, location, and a line about volunteering.
6. Add a **Learn more** button pointing to the website (or **Sign up** pointing
   to `/volunteer/`).
7. Choose the Page username (the handle).
8. Go to **Page settings > Page access** and add your friend as a full admin
   with Facebook control. Both of you turn on 2FA.
9. Publish. Then paste the Page address into `social.facebook` in
   `src/data/site.ts` (or send it to the site maintainer); the footer link appears automatically.

## Instagram

1. Create an account with `info@`, using the same handle.
2. Switch to a **Professional account** (Settings, then Account type and
   tools). Choose **Business** or **Creator** (Business is fine for a nonprofit).
3. Link it to the Facebook Page (Accounts Center) so posts can be shared to both at once.
4. Bio (150 characters), for example: "Preserving the history and heritage of
   Rose Hill. Events, restoration and stories."
5. Link in bio: the website address.
6. Turn on 2FA and add your friend: **Settings > Accounts Center** or assign
   them on the Facebook Page, which can manage Instagram too.
7. Paste the profile address into `social.instagram` in `src/data/site.ts`.

## YouTube (optional)

Only worth it if the foundation will record events or restoration progress.

1. Sign in to Google with `info@` if it is a Google account. If it isn't, create a Google account using
   `info@` as the contact address.
2. Create a channel (**Brand account**, so access can be shared). Name it the same.
3. Add the profile picture, banner, a short description and the website link.
4. Under **Permissions**, add your friend as a Manager.
5. Paste the channel address into `social.youtube` in `src/data/site.ts`.

## Starter content: first 10 posts

Aim for about two posts a week at first. Prepare a few ahead of time.

1. **Hello Rose Hill.** Who we are and why this place matters, with a strong photo of the church.
2. **Our mission.** One sentence on what the foundation is working to preserve.
3. **A photo from the past.** Historic photo with a short caption (and a date if known).
4. **Meet the team.** The people behind the work, with a friendly photo.
5. **Newsletter.** Invite followers to subscribe: `/newsletter/`.
6. **Volunteer.** What help is needed and how to sign up: `/volunteer/`.
7. **Preservation update.** Before and after, or work in progress.
8. **Upcoming event.** Date, time and place, with a link to the Events page.
9. **History fact of the week.** One short story about Rose Hill.
10. **Thank you.** Recognize volunteers or donors (when giving is set up).

Reuse each post on Facebook and Instagram. Mention the website in the caption.

## Routine

- Reply to comments and messages within a couple of days.
- Post each new event and news item the same day it goes on the website.
- Once a quarter, check that both admins can still log in and that 2FA works.
