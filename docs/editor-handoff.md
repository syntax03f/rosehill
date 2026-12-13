# Editor handoff guide

For the person who will look after the Rose Hill Heritage Foundation website
day to day. No coding is needed for anything on this page.

Related guides in this folder: `preview-and-publish.md` (the publishing
workflow in detail), `send-newsletter.md`, `social-media-setup.md`,
`stripe-setup.md`.

## The short version

| I want to... | Where |
| --- | --- |
| Add or change an event, news post, preservation update or photo | `https://www.rosehillheritagefoundation.org/admin/` |
| Send the newsletter | MailerLite (mailerlite.com) |
| See volunteer sign-ups | Netlify, **Forms** |
| See donations | Stripe Dashboard (once donations are set up) |
| Change page wording on About, Contact, etc. | Ask the site maintainer (these pages are not in the editor yet) |

## 1. Log in to the editor

1. Go to `https://www.rosehillheritagefoundation.org/admin/`.
2. Choose **Login with GitHub** and sign in with your own GitHub account.
3. If you see an error after signing in, you probably have not been added as a
   collaborator yet. Ask the site maintainer to add you (see the ownership
   checklist below).

You need a free GitHub account. Turn on two-factor authentication for it.

## 2. Publish something

Everything follows the same steps. Nothing goes live until you press Publish.

1. Pick a section on the left: **Events**, **News**, **Preservation activities**
   or **Photo gallery**. Choose **New**.
2. Fill in the form and choose **Save**. It is now a **Draft** and the live site
   has not changed.
3. Open the **Workflow** tab. After a minute or two your draft shows a
   **Check for Preview** link. Open it to see how the page will look.
4. Move the card to **In review**, then **Ready**.
5. Choose **Publish**, then **Publish now**. It is live in about a minute.

To throw away a draft, open it and choose **Delete unpublished entry**.

### Adding an event

Section **Events**. Fill in the title, start date and time, and a short summary.
The end date, location, image and details are optional. Events whose date has
passed move to the "Past events" list on their own.

### Posting a photo

Section **Photo gallery**. Give it a title, upload the photo and write a short
description of what it shows (for people who use screen readers). A caption is
optional. Photos are resized automatically, so a normal phone or camera photo is
fine.

### Publishing news

Section **News**. Fill in the title, date, short summary and the story. An
image is optional; add a description of it if you do.

### Preservation updates

Section **Preservation activities**. Choose the status (planned, in progress or
completed) so it appears under the right heading.

### Things to know

- **Preview links are public.** Anyone with the link can see them, so keep
  private information out of drafts.
- **Deleting something already published removes it from the site immediately.**
  There is no preview step for deletions.
- If a published item shows without its photo, the photo did not upload
  properly. Open the item, add the image again and republish. The rest of the
  site is not affected.
- If a change does not appear after a few minutes, hard refresh the page
  (Ctrl+F5). If it still does not appear, tell the site maintainer.

## 3. Send the newsletter

See `send-newsletter.md`. In short: log in to MailerLite with the foundation
`info@` address, create a Regular campaign, send it to the **Newsletter**
group, send yourself a test, then send it. Do this four times a year. Keep the
unsubscribe link and mailing address in every issue.

## 4. View volunteer sign-ups

Sign-ups arrive through the form on the Volunteer page.

1. Log in at netlify.com and open the site.
2. Choose **Forms**, then **volunteer**. Each submission is listed with the
   person's details.
3. To get an email for each new sign-up: **Forms > Form notifications > Add
   notification > Email notification**, choose the volunteer form and enter the
   address that should receive them. Do this once.

The free plan keeps a limited number of submissions each month. Download or
copy the details of new volunteers regularly (**Forms > Export CSV**).

## 5. View donations

Donations will be handled by Stripe once the account is created (see
`stripe-setup.md`). After that, log in to the Stripe Dashboard and choose
**Payments** to see each gift and **Balances** to see payouts to the bank.
Do not describe donations as tax-deductible until the foundation is registered
and has approved wording.

## Account ownership checklist

Every account should be registered with the foundation email
`info@rosehillheritagefoundation.org`, not a personal address, and have **two
people** with admin access, so no one person is a single point of failure.
Keep passwords in a shared password manager, and turn on two-factor
authentication everywhere. Save the recovery codes with the password.

Fill in the **Owner** and **Second admin** columns as accounts are created.

| Account | What it does | Status | Owner | Second admin |
| --- | --- | --- | --- | --- |
| Namecheap | Owns the domain `rosehillheritagefoundation.org` and handles the foundation email (`info@`) | In use | | |
| Netlify | Hosts the website, receives volunteer sign-ups, handles editor login | In use (site `rosehill-tiq3`) | | |
| GitHub (repository `syntax03f/rosehill`) | Stores the website and every edit | In use | `syntax03f` | |
| GitHub OAuth app | Lets editors log in to the editor with GitHub | In use, belongs to the account that created it | | |
| MailerLite | Newsletter list and sending | In use | | |
| Stripe | Donations | Not created yet | | |
| Facebook Page, Instagram, YouTube | Social media | Not created yet | | |

### Where the sensitive items sit

- **Domain renewal:** Namecheap. Turn on auto-renew and keep a current payment
  card on file. If the domain lapses, the website and email stop.
- **Email (`info@`):** managed in Namecheap or wherever the mailbox was created.
  Every other account's password reset goes to this address, so protect it most.
- **Website code and content:** GitHub. Editors need to be added as
  **Collaborators** (repository **Settings > Collaborators**). Removing someone
  there removes their ability to publish.
- **Editor login:** depends on the GitHub OAuth app and its connection under
  Netlify **Site configuration > Access & security > OAuth**. If login stops
  working, check that both still exist.

### Adding a new editor

1. They create a GitHub account with two-factor authentication.
2. An admin adds them as a collaborator on `syntax03f/rosehill` (write access).
3. They accept the emailed invitation, then log in at `/admin/`.

### Removing an editor

Remove them from the repository collaborators. If they also had Netlify,
MailerLite or Stripe access, remove those too and change any shared passwords.

## Transfer-of-ownership checklist

Use this when the main volunteer steps back or the site moves to a new person
or to the registered foundation.

1. Create a shared password manager vault for the foundation and move every
   login into it.
2. **Namecheap:** add the new person as the account contact, or transfer the
   domain to the new account (Namecheap **Domain List > Manage > Transfer** has
   the account-to-account push). Check the registrant name and contact email.
3. **Netlify:** invite the new person as an owner under **Team settings >
   Members**. Later transfer the site to the foundation's team if one is created.
4. **GitHub:** the repository belongs to the `syntax03f` account. Move it to a
   foundation-owned GitHub organization (repository **Settings > Transfer**), or
   add the new person as an admin. After a transfer, update the repo name in
   `public/admin/config.yml`, and update the Netlify site's connection and the
   GitHub OAuth app.
5. **MailerLite:** invite the new person as an admin, or change the account email
   and owner. Confirm the sender address and mailing address are still right.
6. **Stripe and social accounts:** add the new person as an administrator or
   manager, then remove the old one. Update the bank account if it changes.
7. Change passwords on shared accounts and generate fresh recovery codes.
8. Test: log in to `/admin/`, publish a draft and delete it, send a MailerLite
   test, and confirm the volunteer form notification still reaches the right inbox.
9. Record the date and new owners in the table above.

## When something breaks

- **The live site stopped updating.** A failed build blocks deploys silently. The
  Netlify **Deploys** page shows the failure and the error. Send that message to
  the site maintainer.
- **Cannot log in to `/admin/`.** Check that you are signed in to the right GitHub
  account and are a collaborator on the repository.
- **A form or the newsletter box looks wrong.** Tell the site maintainer which
  page you were on.
