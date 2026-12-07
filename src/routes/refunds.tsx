import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/refunds")({
  head: () => ({ meta: [{ title: "Refund policy — Intercity Law" }] }),
  component: () => (
    <LegalPage title="Refund policy">
      <h2>Opening fee</h2>
      <p>
        If you cancel before any work has started on your matter, the opening fee is refunded in full to
        the card used. Once work has started we refund the part not yet earned.
      </p>
      <h2>Continuing cover</h2>
      <p>
        Cancel at any time; cover runs to the end of the period already paid. Monthly payments already
        taken are not refunded for a period that has started, unless we failed to provide the service.
      </p>
      <h2>Consumer rights</h2>
      <p>
        Nothing here limits rights you have under the Consumer Contracts Regulations or other law that
        cannot be excluded. Refunds are returned through Stripe and usually reach you within 5 to 10
        working days.
      </p>
    </LegalPage>
  ),
});
