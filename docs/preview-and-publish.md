# Publishing

Publishing is immediate. There are no drafts and no preview web addresses, so
check your work in the editor before you press Publish.

## For editors

1. Go to `https://www.rosehillheritagefoundation.org/admin/` and choose **Login with GitHub**.
2. Pick a section (Events, News, Preservation, Photo gallery) and choose **New**, or open an existing item to change it.
3. Fill in the form. The pane beside it shows a live preview.
4. Choose **Publish**, then **Publish now**. The change goes live in about a minute.

## What to know

- **Publish once per item.** Each publish triggers one Netlify build, and the
  Netlify plan has a limited monthly credit pool. Finish all your edits to an
  item before publishing instead of publishing small fixes one after another.
- **Deleting a published item is immediate.** It is removed from the site right away.
- **Who can publish.** Only GitHub accounts with write access to the
  `syntax03f/rosehill` repository can publish. Add editors under the
  repository's Settings, then Collaborators.

## How it works (for the site maintainer)

- The CMS uses Decap's default simple publish mode (`public/admin/config.yml`,
  no `publish_mode` set). Publishing commits directly to `main`, and Netlify
  deploys `main` to the live site: one build per publish.
- This replaced `editorial_workflow` on 2026-12-13. That mode created a
  `cms/<collection>/<slug>` branch and pull request for every draft, and
  Netlify built a Deploy Preview for each one, roughly doubling build usage
  and exhausting the Netlify credits.
- If previews are wanted again, restore `publish_mode: editorial_workflow`
  and check that Netlify deploy previews are enabled.
- Existing `cms/*` branches and open pull requests are leftovers from the old
  workflow and can be closed.
