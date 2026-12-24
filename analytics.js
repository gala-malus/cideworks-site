/* Cideworks site analytics — PostHog (EU Cloud).
 *
 * The project token is a public client-side key (it is designed to ship in
 * page source). No personal data, no session replay, no third-party cookies;
 * DNT is respected. Events: $pageview (automatic), demo_click, gumroad_click,
 * fm_kit_interest — triggered by [data-ph-event] links.
 */
(function () {
  var POSTHOG_TOKEN = "phc_p6QdTQDMW7L5VJP6hn7KPM5YWpXoreBoftsrw8yUUDLY";
  var POSTHOG_HOST = "https://eu.i.posthog.com";

  // Do not send events from local previews or tests.
  if (location.hostname === "127.0.0.1" || location.hostname === "localhost") return;

  // Official posthog-js loader snippet.
  !function (t, e) {
    var o, n, p, r;
    e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) {
      function g(t, e) {
        var o = e.split(".");
        2 == o.length && (t = t[o[0]], e = o[1]);
        t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
      }
      (p = t.createElement("script")).type = "text/javascript";
      p.crossOrigin = "anonymous";
      p.async = true;
      p.src = s.api_host.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js";
      (r = t.getElementsByTagName("script")[0]).parentNode.insertBefore(p, r);
      var u = e;
      void 0 !== a ? u = e[a] = [] : a = "posthog";
      u.people = u.people || [];
      Object.defineProperty(u, "toString", { configurable: true, enumerable: true, writable: true, value: function (t) { var e = "posthog"; return "posthog" !== a && (e += "." + a), t || (e += " (stub)"), e; } });
      Object.defineProperty(u.people, "toString", { configurable: true, enumerable: true, writable: true, value: function () { return u.toString(1) + ".people (stub)"; } });
      o = "init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" ");
      for (n = 0; n < o.length; n++) g(u, o[n]);
      e._i.push([i, s, a]);
    }, e.__SV = 1);
  }(document, window.posthog || []);

  posthog.init(POSTHOG_TOKEN, {
    api_host: POSTHOG_HOST,
    defaults: "2026-08-30",
    capture_pageview: true,
    person_profiles: "identified_only",
    autocapture: false,
    disable_session_recording: true,
    respect_dnt: true
  });

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[data-ph-event]") : null;
    if (!a) return;
    posthog.capture(a.getAttribute("data-ph-event"), { destination: a.getAttribute("href") });
  });
})();
