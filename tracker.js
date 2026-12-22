/* Reusable pageview tracker: configure on the script tag, include once per page. */
(() => {
  "use strict";
  const script = document.currentScript;
  const warn = () => console.warn("Analytics pageview could not be recorded.");
  try {
    const endpoint = script.dataset.endpoint;
    const siteId = script.dataset.siteId;
    if (!endpoint || !siteId) throw new Error("Missing tracker configuration");

    const key = `cmput393:visitor:${siteId}`;
    let visitorId = localStorage.getItem(key);
    if (!visitorId) {
      visitorId = crypto.randomUUID();
      localStorage.setItem(key, visitorId);
    }

    let referrer = null;
    if (document.referrer) {
      const source = new URL(document.referrer);
      // A multi-page site's own origin is not an external referral.
      if (source.origin !== location.origin) referrer = document.referrer;
    }
    const event = {
      event_id: crypto.randomUUID(),
      site_id: siteId,
      visitor_id: visitorId,
      ts: new Date().toISOString(),
      path: location.pathname,
      referrer,
    };
    fetch(endpoint, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify([event]),
    }).then(async (response) => {
      if (response.status !== 200 || (await response.json()).accepted !== 1) warn();
    }).catch(warn);
  } catch {
    // Storage denial, unsupported browser APIs, or invalid configuration must
    // not break the tracked page. No fallback identity, retry, or extra data.
    warn();
  }
})();
