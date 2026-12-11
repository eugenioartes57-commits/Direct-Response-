(function () {
  "use strict";

  // Insert the real IDs here before publishing. Empty values intentionally send no analytics.
  window.BELLE_TRACKING_CONFIG = window.BELLE_TRACKING_CONFIG || {
    ga4MeasurementId: ""
  };

  var STORAGE_KEY = "belle_nail_funnel_v1";
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "ttclid"];
  var stored = {};
  try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (error) { stored = {}; }

  var params = new URLSearchParams(window.location.search);
  // Keep one attribution record across the quiz → sales → checkout journey, but clear stale data on a new tab/session.
  try {
    var sessionStart = Number(sessionStorage.getItem("belle_nail_session_started_at"));
    var activeJourney = sessionStart > 0 && Date.now() - sessionStart < 24 * 60 * 60 * 1000;
    if (!activeJourney) stored = {};
    sessionStorage.setItem("belle_nail_session_started_at", String(activeJourney ? sessionStart : Date.now()));
  } catch (error) { /* Browser storage may be disabled. */ }
  var utms = stored.utms && typeof stored.utms === "object" ? stored.utms : {};
  UTM_KEYS.forEach(function (key) {
    var value = params.get(key);
    if (value) utms[key] = value;
  });

  function firstParam(names) {
    for (var i = 0; i < names.length; i += 1) {
      var value = params.get(names[i]);
      if (value) return value;
    }
    return "";
  }
  function identifyCreative(value) {
    var raw = String(value || "").trim();
    var normalized = raw.toLowerCase().replace(/[\s-]+/g, "_");
    if (/^(1|c1|criativo_?1|creative_?1|ad_?1)$/.test(normalized)) return "criativo_1";
    if (/^(2|c2|criativo_?2|creative_?2|ad_?2)$/.test(normalized)) return "criativo_2";
    return raw || "não identificado";
  }
  var creativeInput = firstParam(["creative_id", "ad_creative", "creative", "utm_creative", "utm_content"]);
  var creative = creativeInput ? identifyCreative(creativeInput) : (stored.creative || "não identificado");
  var source = firstParam(["ad_source", "utm_source", "source"]) || stored.source || document.referrer || "não identificado";
  var campaign = firstParam(["utm_campaign", "campaign"]) || stored.campaign || "";

  stored.version = 1;
  stored.source = source;
  stored.campaign = campaign;
  stored.creative = creative;
  stored.creative_angle = creative === "criativo_1" ? "Ganhar o próprio dinheiro" : (creative === "criativo_2" ? "Aprender uma nova profissão" : (stored.creative_angle || ""));
  stored.utms = utms;
  stored.answers = Array.isArray(stored.answers) ? stored.answers : [];
  persist();

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stored)); } catch (error) { /* Storage can be disabled by the browser. */ }
  }

  var isLocalHost = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname || "");
  var gaId = isLocalHost ? "" : String(window.BELLE_TRACKING_CONFIG.ga4MeasurementId || "").trim();

  if (gaId) {
    var gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
    document.head.appendChild(gaScript);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", gaId, { send_page_view: false });
  }

  function track(name, details) {
    details = details || {};
    if (name === "InitiateCheckout" || name === "Purchase") return;
    // PageView is sent by the Meta Pixel base snippet in each HTML head.
    // Other funnel events can use the same Pixel without initializing it again.
    if (name !== "PageView" && typeof window.fbq === "function") {
      var standardPixelEvents = ["ViewContent", "Lead", "CompleteRegistration", "Search"];
      if (standardPixelEvents.indexOf(name) !== -1) window.fbq("track", name, details);
      else window.fbq("trackCustom", name, details);
    }
    if (gaId && typeof window.gtag === "function") {
      window.gtag("event", name, details);
    }
  }
  function getRecord() { return stored; }
  function updateRecord(changes) {
    Object.keys(changes || {}).forEach(function (key) { stored[key] = changes[key]; });
    persist();
    return stored;
  }
  function getCookie(name) {
    var prefix = name + "=";
    var cookies = document.cookie ? document.cookie.split(";") : [];
    for (var i = 0; i < cookies.length; i += 1) {
      var cookie = cookies[i].trim();
      if (cookie.indexOf(prefix) === 0) {
        var value = cookie.slice(prefix.length);
        try { return decodeURIComponent(value); } catch (error) { return value; }
      }
    }
    return "";
  }
  function withFunnelParams(href) {
    var url = new URL(href, window.location.href);
    var destinationKeys = new Set(url.searchParams.keys());
    new URLSearchParams(window.location.search).forEach(function (value, key) {
      if (!destinationKeys.has(key)) url.searchParams.append(key, value);
    });
    ["_fbc", "_fbp"].forEach(function (cookieName) {
      var cookieValue = getCookie(cookieName);
      if (cookieValue) url.searchParams.set(cookieName, cookieValue);
    });
    UTM_KEYS.forEach(function (key) {
      if (utms[key] && !url.searchParams.has(key)) url.searchParams.set(key, utms[key]);
    });
    if (stored.source && stored.source !== "não identificado" && !url.searchParams.has("ad_source")) url.searchParams.set("ad_source", stored.source);
    if (stored.campaign && !url.searchParams.has("campaign")) url.searchParams.set("campaign", stored.campaign);
    if (stored.creative && stored.creative !== "não identificado" && !url.searchParams.has("ad_creative")) url.searchParams.set("ad_creative", stored.creative);
    if (Array.isArray(stored.answers) && stored.answers.length && !url.searchParams.has("quiz_answers")) url.searchParams.set("quiz_answers", stored.answers.join(","));
    if (Number.isFinite(stored.score) && !url.searchParams.has("quiz_score")) url.searchParams.set("quiz_score", String(stored.score));
    if (stored.lead_class && !url.searchParams.has("lead_class")) url.searchParams.set("lead_class", stored.lead_class);
    if (stored.sales_visited && !url.searchParams.has("sales_visit")) url.searchParams.set("sales_visit", "1");
    return url.toString();
  }

  window.BelleFunnel = {
    track: track,
    getRecord: getRecord,
    updateRecord: updateRecord,
    withFunnelParams: withFunnelParams,
    storageKey: STORAGE_KEY,
    creativeAngles: {
      criativo_1: "Ganhar o próprio dinheiro",
      criativo_2: "Aprender uma nova profissão"
    }
  };

  track("PageView", { page_path: window.location.pathname, ad_creative: creative });
}());
