/* svoy-tehnadzor counter: single source of the collector address.
   On tunnel restart only this file changes - site pages never embed the URL. */
(function () {
  try {
    var HIT_BASE = "https://urls-recommended-generally-chairs.trycloudflare.com";
    var q = new URLSearchParams(location.search);
    var img = new Image();
    img.referrerPolicy = "no-referrer-when-downgrade";
    img.src = HIT_BASE + "/hit?p=" + encodeURIComponent(location.pathname)
      + "&r=" + encodeURIComponent(document.referrer || "")
      + "&us=" + encodeURIComponent(q.get("utm_source") || "")
      + "&um=" + encodeURIComponent(q.get("utm_medium") || "")
      + "&uc=" + encodeURIComponent(q.get("utm_campaign") || "")
      + "&un=" + encodeURIComponent(q.get("utm_content") || "")
      + "&t=" + Date.now();
  } catch (e) {}
})();
