import Script from "next/script";

/**
 * Leads inbox (appointment.shopamarketing.com). It remembers the ad that brought the visitor; forms send their
 * enquiry with sendToLeadsInbox() once it has gone through. "marked" stops it reading any form on its own,
 * so the unsubscribe form and other non-lead forms are never sent.
 */
export function LeadsInboxScript() {
  return (
    <Script
      id="leads-inbox"
      src="https://appointment.shopamarketing.com/leads.js"
      strategy="afterInteractive"
      data-site="2bba01526381"
      data-forms="marked"
    />
  );
}
