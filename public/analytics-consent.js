(function () {
  const measurementId = "G-STEFZW1796";
  const consentKey = "analytics_consent_v1";
  const banner = document.getElementById("analytics-banner");
  const settings = document.getElementById("analytics-settings");
  if (!banner || !settings) return;

  const language = document.documentElement.lang === "lt" ? "lt" : "en";
  const messages = {
    en: {
      message: "We use Google Analytics to understand visits and improve this site. Analytics loads only if you accept. You can change your choice later in Privacy settings.",
      accept: "Accept analytics", reject: "Reject", settings: "Privacy settings"
    },
    lt: {
      message: "Naudojame „Google Analytics“ apsilankymams suprasti ir svetainei tobulinti. Analitika įjungiama tik jums sutikus. Savo pasirinkimą galėsite pakeisti privatumo nustatymuose.",
      accept: "Sutinku su analitika", reject: "Nesutinku", settings: "Privatumo nustatymai"
    }
  }[language];

  document.getElementById("analytics-message").textContent = messages.message;
  banner.querySelector('[data-analytics-choice="accepted"]').textContent = messages.accept;
  banner.querySelector('[data-analytics-choice="rejected"]').textContent = messages.reject;
  settings.textContent = messages.settings;

  function loadAnalytics() {
    if (window.gtag) {
      window[`ga-disable-${measurementId}`] = false;
      window.gtag("consent", "update", { analytics_storage: "granted" });
      window.gtag("event", "page_view", { page_location: location.href, page_title: document.title });
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId);
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  }

  function saveChoice(choice) {
    try { localStorage.setItem(consentKey, choice); } catch (_) { /* Keep the site usable if storage is unavailable. */ }
    banner.hidden = true;
    if (choice === "accepted") {
      loadAnalytics();
    } else {
      window[`ga-disable-${measurementId}`] = true;
      if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
    }
  }

  settings.addEventListener("click", function () {
    banner.hidden = false;
    banner.querySelector('[data-analytics-choice="accepted"]').focus();
  });
  banner.querySelectorAll("[data-analytics-choice]").forEach(function (button) {
    button.addEventListener("click", function () { saveChoice(button.dataset.analyticsChoice); });
  });

  let savedChoice = null;
  try { savedChoice = localStorage.getItem(consentKey); } catch (_) { /* Ask again on the next visit. */ }
  if (savedChoice === "accepted") loadAnalytics();
  else if (savedChoice !== "rejected") banner.hidden = false;
})();
