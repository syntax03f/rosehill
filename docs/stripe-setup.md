# Set up donations with Stripe

The Donate page (`/donate/`) is built and shows a neutral "online giving is not
open yet" message. It switches on when you paste Stripe Payment Links into
`src/data/site.ts` (`donate.oneTime` and `donate.monthly`); the Donate menu
item appears at the same time.

## Wording rule

The foundation is not registered yet. Until it is, **do not say** donations are
tax-deductible, that the foundation is a 501(c)(3) or tax-exempt, or promise
receipts for tax purposes. The page uses neutral wording only.

## What Stripe will ask for

You create the account; nobody else can. Have these ready:

- The business type. Stripe offers **Nonprofit**, **Company**, and **Individual /
  sole proprietor**. An unregistered group usually cannot claim Nonprofit; if
  unsure, ask Stripe support before choosing. Do not guess.
- A legal name and address, and the name, date of birth and ID details of the
  person responsible for the account.
- A bank account that can receive payouts. Ideally an account in the
  foundation's name, which most banks will open only once the foundation has
  its registration paperwork. Using a personal account in the interim is
  possible but mixes personal and foundation money, so decide this on purpose.
- An EIN, if one has been issued (you can apply for free at irs.gov once the
  organization exists).
- The website address (`https://www.rosehillheritagefoundation.org`) and a
  support email (`info@rosehillheritagefoundation.org`).
- Turn on two-factor authentication and add a second person as an administrator.

## Create the Payment Links

1. In the Stripe Dashboard choose **Payment Links**, then **New**.
2. **One-time**: add a product named "Donation to Rose Hill Heritage Foundation".
   Choose **Customers choose what to pay** and set a suggested amount (for
   example $25) and a minimum.
3. **Monthly**: create a second link with a **recurring** price. Stripe does not
   let donors choose the amount on a recurring link, so make a fixed one
   ($10 per month), and add more links for other tiers if wanted.
4. Set the confirmation message to "Thank you for supporting Rose Hill." Leave
   out any tax language.
5. Copy each link (it starts with `https://buy.stripe.com/`) and send them to the
   site maintainer, or paste them into `src/data/site.ts`.

## Fees and nonprofit rates

Standard card processing is about 2.9% plus 30 cents per payment. Stripe offers
discounted rates to verified nonprofits; this needs registered nonprofit status
and an application, so it is a later step. Check Stripe's current pricing page
before relying on those numbers.

## After the foundation is registered

- Add the legal name, EIN and tax-exempt status to the Donate page and footer,
  with whatever wording your attorney or accountant approves.
- Set up donation receipts (Stripe can email them automatically).
- Apply for Stripe's nonprofit pricing.
- Review state rules for soliciting donations; many states require registration
  before asking for gifts.
