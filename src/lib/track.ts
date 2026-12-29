'use client';

type Params = Record<string, string | number | boolean>;

/**
 * Push a funnel event to the GTM dataLayer (GTM forwards it to GA4 once a trigger is set up for it).
 * Never throws: analytics must not break the page.
 */
export function track(event: string, params: Params = {}) {
  try {
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    (w.dataLayer ??= []).push({ event, ...params });
  } catch {
    // ignore
  }
}
