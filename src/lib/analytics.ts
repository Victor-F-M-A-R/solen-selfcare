declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

function safeTrack(eventName: string, params?: AnalyticsParams) {
  if (typeof window === 'undefined') return;

  if (window.gtag) {
    window.gtag('event', eventName, params);
  }

  if (window.fbq) {
    window.fbq('track', eventName, params);
  }

  if (window.dataLayer) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackLead(params?: AnalyticsParams) {
  safeTrack('Lead', params);
}

export function trackSchedule(params?: AnalyticsParams) {
  safeTrack('Schedule', params);
}
