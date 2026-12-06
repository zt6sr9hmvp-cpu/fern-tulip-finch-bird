import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy policy — Intercity Law" }] }),
  component: () => (
    <LegalPage title="Privacy policy">
      <h2>What we hold</h2>
      <p>
        Your account (name, email), the matters you open (business name, size, the issue you describe), and a
        record of payments and subscriptions. Card details are entered at Stripe and never reach this site.
      </p>
      <h2>Who we share it with</h2>
      <p>
        Stripe, to take payment. Our hosting and database providers, to run the service. Nothing is sold. The
        visitor check does not send your address to any third party unless you press the lookup button, in
        which case your public address is sent to ipwho.is and public STUN servers (Google, Cloudflare) are
        asked for your public address, for that one lookup.
      </p>
      <h2>Newsfeed</h2>
      <p>
        Network activity on the newsfeed shows only that a matter was opened or closed, with country and
        size. It never shows client names or the text of an issue.
      </p>
      <h2>Your rights</h2>
      <p>
        Under UK GDPR and, where it applies, US state privacy law you can ask for access, correction or
        deletion of your data. Ask through the contact route on the site. Records we must keep for
        regulatory or tax reasons are kept for the period the rules require.
      </p>
    </LegalPage>
  ),
});
