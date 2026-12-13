# Send the quarterly newsletter

The newsletter is sent with MailerLite (log in with the foundation's
`info@` address). Subscribers join through the signup form on the site, confirm
their email (double opt-in), and land in the **Newsletter** group.

## Each quarter

1. Log in at mailerlite.com and choose **Campaigns**, then **Create campaign**.
2. Choose **Regular campaign**. Name it with the season and year, for example
   "Winter 2027".
3. Set the **Subject** (and a short preview text). Set the sender to the
   foundation name and the `info@` address.
4. Under **Recipients**, choose **Select groups** and pick **Newsletter**.
5. Choose **Design**, start from the saved brand template (or last quarter's
   issue), and replace the text and photos. Typical sections: a short note,
   upcoming events, preservation progress, thank-yous.
6. Choose **Send test email**, check it on your phone, and read every link.
7. Choose **Schedule** or **Send**.

## Good to know

- Every issue must keep the unsubscribe link and the foundation's mailing
  address in the footer. MailerLite adds them to the template; do not delete them.
- Do not import a purchased or copied email list. Only people who signed up
  (or who clearly asked to be added) should be in the group.
- To remove someone, open **Subscribers**, find them and choose **Unsubscribe**.
- The signup form is switched on in `src/data/site.ts` (`newsletter.accountId`
  and `newsletter.formId`). Change those if the form is ever recreated.
