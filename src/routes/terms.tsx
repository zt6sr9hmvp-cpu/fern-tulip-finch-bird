import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms — Intercity Law" }] }),
  component: () => (
    <LegalPage title="Terms of use">
      <h2>The service</h2>
      <p>
        Intercity Law, part of Gerber Enterprises, offers an online desk, instruments and matter intake.
        Using the site or paying a fee does not on its own create a solicitor-client relationship. A
        relationship exists only when we confirm in writing that we act for you.
      </p>
      <h2>Fees</h2>
      <p>
        The opening fee and any continuing cover are shown in the currency of your matter before you pay.
        Payment is taken by card through Stripe. Continuing cover renews monthly until cancelled.
      </p>
      <h2>Client money (SRA compliance note)</h2>
      <p>
        Card payments through this site are for the firm’s own fees only. Money held on behalf of a client
        or third party is client money under the SRA Accounts Rules and must go to a client account, not
        through this payment flow. Do not send settlement sums, deposits or other client money here. The
        firm must confirm its Stripe and banking arrangements comply with the SRA Accounts Rules before
        taking live payments.
      </p>
      <h2>Instruments</h2>
      <p>The calculators and drafts are illustrative. Have a lawyer read them before you rely on them.</p>
    </LegalPage>
  ),
});
