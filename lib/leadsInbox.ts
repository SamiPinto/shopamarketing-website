type Value = string | number | boolean | string[] | null | undefined;

declare global {
  interface Window {
    ShopaLeads?: { submit: (lead: object) => unknown };
  }
}

/**
 * Copies an enquiry that has gone through to the Leads inbox. Call it only after the form's own send succeeded
 * and its spam checks passed. Never throws and never holds up the form.
 */
export function sendToLeadsInbox(lead: {
  formName: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  fields?: Record<string, Value>;
}) {
  try {
    const fields: Record<string, string> = {};
    for (const [k, v] of Object.entries(lead.fields ?? {})) {
      if (v === null || v === undefined || v === "" || v === false || (Array.isArray(v) && !v.length)) continue;
      fields[k] = Array.isArray(v) ? v.join(", ") : v === true ? "Yes" : String(v);
    }
    window.ShopaLeads?.submit({ ...lead, fields });
  } catch {
    // The inbox is a copy: the enquiry already reached its own handler.
  }
}
