import TemplateScripts from "@/components/TemplateScripts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Privacy Policy | Shopa Marketing',
  description:
    'How Shopa Marketing collects, uses, stores and protects your personal information, and the choices you have about your data.',
};

export default function PrivacyPolicyPage() {
  const sections = [
    {
      id: 'collection',
      title: 'Collection Of Personal Information',
      body: (
        <>
          <p>We collect personal information that is reasonably necessary to provide our services, including your name, contact details, location, occupation, business information, payment details, recordings and transcripts of calls with our team, SMS and email records, and any correspondence you send us.</p>
          <p>We collect this information when you visit our website, subscribe to our newsletter, contact us directly, engage our services, or interact with us on social media. Where practicable, we will collect personal information directly from you. We may also obtain contact details from third parties, such as businesses whose assets we acquire, lead and data providers, and publicly available sources. We use this information only as described in this policy, and you can ask us to remove your details at any time.</p>
        </>
      ),
    },
    {
      id: 'use',
      title: 'Use Of Personal Information',
      body: (
        <>
          <p>We use your personal information to provide and improve our services, communicate with you about enquiries and promotions, and meet our legal obligations.</p>
          <p>We will only use your personal information for the purpose for which it was collected, or for related purposes you would reasonably expect.</p>
        </>
      ),
    },
    {
      id: 'automated',
      title: 'Automated Decisions',
      body: (
        <p>Our billing system applies the payment terms in your agreement automatically. Using your name and contact details, your contract and payment schedule, and your payment history, it may retry a declined card payment, send overdue payment reminders that can lead to referral to a debt collection agency, let an offer lapse if it is not accepted in time, and cancel a booking that remains unpaid. These steps are made by the system itself, following set rules.</p>
      ),
    },
    {
      id: 'disclosure',
      title: 'Disclosure Of Personal Information',
      body: (
        <>
          <p>We may disclose personal information to:</p>
          <ul>
            <li>Service providers who assist us in operating our business;</li>
            <li>Regulatory authorities where required by law;</li>
            <li>Professional advisers such as lawyers and accountants;</li>
            <li>Our payment provider, Stripe, and debt collection agencies where an account is overdue;</li>
            <li>Our group company Brand Vantage Marketing Private Limited in India, which provides operational support on our behalf;</li>
            <li>Other third parties with your consent.</li>
          </ul>
          <p>We require third parties who handle personal information on our behalf to comply with the Australian Privacy Principles.</p>
        </>
      ),
    },
    {
      id: 'overseas',
      title: 'Overseas Disclosure',
      body: (
        <p>We and our service providers store and access personal information outside Australia, including in India, Singapore, the United Arab Emirates, the United States and the European Union.</p>
      ),
    },
    {
      id: 'security',
      title: 'Data Security',
      body: (
        <p>We take reasonable steps to protect personal information from misuse, interference, loss, unauthorised access, modification and disclosure, including secure storage systems, access controls, and staff training. However, no transmission of information over the internet is completely secure, and we cannot guarantee the security of information transmitted to us online. Card payments are processed by Stripe, which holds your full card details. We keep only the card brand, the last four digits and the expiry date.</p>
      ),
    },
    {
      id: 'retention',
      title: 'Retention And Destruction Of Personal Information',
      body: (
        <p>We retain personal information only for as long as it is needed for the purposes for which it was collected, or as required by law. When personal information is no longer required, we take reasonable steps to destroy or de-identify it.</p>
      ),
    },
    {
      id: 'access',
      title: 'Access And Correction',
      body: (
        <p>You may request access to the personal information we hold about you, and ask us to correct any information that is inaccurate, out of date or incomplete. We will respond to access and correction requests within a reasonable timeframe.</p>
      ),
    },
    {
      id: 'marketing',
      title: 'Marketing Communications',
      body: (
        <p>Our marketing communications comply with the Spam Act 2003 (Cth). You can opt out of receiving marketing communications at any time by using the unsubscribe link in our emails or by contacting us at customerservice@shopamarketing.com.au.</p>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies, Analytics And Advertising',
      body: (
        <>
          <p>Our website uses cookies and analytics tools, including Google Analytics, to help us understand how visitors use the site. This may involve the collection of information such as your IP address, browser type and device information. You can manage or disable cookies through your browser settings.</p>
          <p>We also use the Meta Pixel, a tool provided by Meta Platforms, Inc. (the operator of Facebook and Instagram). The Meta Pixel uses cookies and similar technologies to collect information about your visit, such as the pages you view, actions you take on our site, your IP address, browser and device information. Meta may link this information to your Facebook or Instagram account if you have one. We use it to measure the effectiveness of our advertising, to show relevant ads to people who have visited our website, and to reach people with similar interests. When you submit a contact form on our website, your name, email address and phone number are also sent to Meta for this purpose. Meta handles this information in accordance with its own <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</p>
          <p>You can control how Meta uses this information to show you ads through your <a href="https://www.facebook.com/adpreferences/" target="_blank" rel="noopener noreferrer">Facebook Ad Preferences</a>, opt out of interest-based advertising from participating companies at <a href="https://youronlinechoices.com.au/" target="_blank" rel="noopener noreferrer">youronlinechoices.com.au</a>, or block cookies in your browser settings.</p>
          <p>We also use the Apollo.io website tracker, provided by Apollo.io (ZenLeads Inc.). It uses cookies and similar technologies to collect information about your visit, such as the pages you view, your IP address, browser and device information, and may use this to identify the organisation you are visiting from and match it to business contact information Apollo holds. We use it to understand which businesses are interested in our services. Apollo handles this information in accordance with its own <a href="https://www.apollo.io/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. You can block this tracking by disabling cookies in your browser settings.</p>
        </>
      ),
    },
    {
      id: 'complaints',
      title: 'Complaints',
      body: (
        <p>If you believe we have breached your privacy, please contact us using the details below. We aim to resolve complaints within 30 days. If you are not satisfied with our response, you may escalate your complaint to the Office of the Australian Information Commissioner (OAIC) on 1300 363 992.</p>
      ),
    },
    {
      id: 'contact',
      title: 'Contact Us',
      body: (
        <p>If you have any questions about this Privacy Policy or how we handle your personal information, please contact us at accounts@shopamarketing.com.au or write to us at 3 Albert Coates Lane, Melbourne VIC 3000.</p>
      ),
    },
    {
      id: 'updates',
      title: 'Updates To This Policy',
      body: (
        <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page, and your continued use of our website or services indicates your acceptance of the updated policy.</p>
      ),
    },
  ];

  return (
    <>
      <TemplateScripts />

      {/* preloader */}
      <div id="preloader">
        <div className="loader_line"></div>
      </div>

      {/* ── HERO ── */}
      <section className="wds-legal-hero" data-navbar-dark="true">
        <span className="wds-legal-hero__ghost" aria-hidden="true">Privacy</span>
        <div className="container chy-container-1">
          <h1 className="chy-title-1 wds-legal-hero__title wow fadeInLeft">Privacy Policy</h1>
          <span className="wds-legal-hero__meta wow fadeInUp" style={{ textTransform: 'none', letterSpacing: 0 }}>Last updated: 21 December 2026</span>
        </div>
      </section>

      {/* ── BODY — sticky TOC + numbered sections ── */}
      <div className="pt-90 pb-110 bg-default">
        <div className="container chy-container-1">
          <div className="wds-legal-layout">

            <ul className="wds-legal-toc">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}><span>{i < 9 ? `0${i + 1}` : `${i + 1}`}</span>{s.title}</a>
                </li>
              ))}
            </ul>

            <div>
              <div className="wds-legal-section">
                <p>This policy applies to Shopa Marketing LLC (“we”, “us”, “our”). Shopa Marketing Australia Pty Ltd (ABN 48 662 586 558) acts as our payment and collections agent in Australia.</p>
              </div>

              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="wds-legal-section">
                  <span className="wds-legal-section__num" aria-hidden="true">{i < 9 ? `0${i + 1}` : `${i + 1}`}</span>
                  <h2>{s.title}</h2>
                  {s.body}
                </section>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* back to top */}
      <div className="scroll-top has-home-1">
        <div className="scroll-top-wrap">
          <i className="icon-1 fal fa-long-arrow-up"></i>
        </div>
      </div>

      {/* overlay */}
      <div className="offcanvas-overlay"></div>
    </>
  );
}
