# Preview before publishing

Nothing goes live on the site until someone presses Publish. Every change
gets its own preview web address first, so you can check it before it is live.

## For editors

1. Go to `https://www.rosehillheritagefoundation.org/admin/` and choose **Login with GitHub**.
2. Pick a section (Events, News, Preservation, Photo gallery) and choose **New**, or open an existing item to change it.
3. Fill in the form and choose **Save**. The item is now a **Draft**. The live site has not changed.
4. Open the **Workflow** tab (top of the page). Your draft is in the **Drafts** column. After a minute or two it shows a **Check for Preview** link. Open it to see exactly how the change will look.
5. When you are happy, drag the card to **In review**, then **Ready**. (If someone else should look first, tell them to open the preview link.)
6. Choose **Publish**, then **Publish now**. The change goes live in about a minute.

To abandon a draft, open it and choose **Delete unpublished entry**.

## What to know

- **Preview links are public.** Anyone with the link can view them, and the
  address is not password protected. Do not put private information in a draft.
- **Deleting a published item is immediate.** Deleting something that is already
  live removes it from the site right away, with no preview step.
- **Who can publish.** Only GitHub accounts with write access to the
  `syntax03f/rosehill` repository can save or publish. Add editors under the
  repository's Settings, then Collaborators.

## How it works (for the site maintainer)

- The CMS uses Decap's `editorial_workflow` mode (`public/admin/config.yml`).
  Each draft is saved on its own branch named `cms/<collection>/<slug>` and
  opened as a pull request labelled `decap-cms/draft`, `decap-cms/pending_review`
  or `decap-cms/pending_publish`.
- Netlify builds a Deploy Preview for each pull request at
  `https://deploy-preview-<PR number>--rosehill-tiq3.netlify.app`.
- Publishing merges the pull request into `main`; Netlify then deploys `main`
  to the live site.
- Verified on 2026-12-12 with a test news post: draft created branch and
  pull request #1, Netlify built the preview, publishing merged it into `main`.
