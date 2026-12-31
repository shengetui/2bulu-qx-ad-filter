/*
 * Two-step road (iOS / Quantumult X) response adaptation.
 *
 * Targets the JSON responses observed in the supplied HAR:
 *   - helper.2bulu.com/adConfig/get
 *   - helper.2bulu.com/v9/home/indexConfig
 *   - helper.2bulu.com/v9/home/feed
 *   - helper.2bulu.com/v9/routeChannel/topic
 *   - helper.2bulu.com/v9/routeChannel/activity
 *   - helper.2bulu.com/promote/getAppUserModule
 *
 * The script only changes ad flags, removes feed objects whose numeric type is
 * 1, hides selected homepage sections, and empties the route-channel campaign
 * arrays. It leaves normal feed content, route results and nearby-route data
 * intact.
 */
(function () {
  var original = ($response && typeof $response.body === "string") ? $response.body : "";
  var requestUrl = ($request && $request.url) || "";
  var parsed;

  try {
    parsed = JSON.parse(original);
  } catch (e) {
    $done({ body: original });
    return;
  }

  if (/\/adConfig\/get(?:\?|$)/.test(requestUrl)) {
    if (parsed && parsed.data && typeof parsed.data === "object") {
      parsed.data.freeAdEnabled = false;
      parsed.data.homeIconAdEnabled = false;
      if (parsed.data.splashAd && typeof parsed.data.splashAd === "object") {
        parsed.data.splashAd.on = false;
        parsed.data.splashAd.adList = [];
      }
      if (parsed.data.interstitialAd && typeof parsed.data.interstitialAd === "object") {
        parsed.data.interstitialAd.on = false;
      }
    }
  } else if (/\/v9\/home\/feed(?:\?|$)/.test(requestUrl)) {
    if (parsed && Array.isArray(parsed.data)) {
      parsed.data = parsed.data.filter(function (item) {
        return !(item && item.type === 1);
      });
    }
  } else if (/\/v9\/routeChannel\/(?:topic|activity)(?:\?|$)/.test(requestUrl)) {
    // The route-channel topic cards and campaign banner sit above “附近路线”.
    // Return an empty array so the route list and nearby-route data remain
    // available below them.
    if (parsed && Array.isArray(parsed.data)) {
      parsed.data = [];
    }
  } else if (/\/promote\/getAppUserModule(?:\?|$)/.test(requestUrl)) {
    // The cloud response contains a “两步路商城” mini-program entry. Keep
    // the item so the app can retain its button, but remove its launch value.
    if (parsed && Array.isArray(parsed.data)) {
      parsed.data.forEach(function (module) {
        if (!module || !Array.isArray(module.items)) {
          return;
        }
        module.items.forEach(function (item) {
          if (!item) {
            return;
          }
          var name = String(item.name || "");
          var value = String(item.value || "");
          if (name === "两步路商城" || value.indexOf("gh_7e9665f3dee8") >= 0) {
            item.value = "";
            if (Object.prototype.hasOwnProperty.call(item, "linkValue")) {
              item.linkValue = "";
            }
            if (Object.prototype.hasOwnProperty.call(item, "url")) {
              item.url = "";
            }
            if (Object.prototype.hasOwnProperty.call(item, "appScheme")) {
              item.appScheme = "";
            }
          }
        });
      });
    }
  } else if (/\/v9\/home\/indexConfig(?:\?|$)/.test(requestUrl)) {
    if (parsed && parsed.data && Array.isArray(parsed.data.sections)) {
      parsed.data.sections = parsed.data.sections.filter(function (section) {
        if (!section) {
          return false;
        }
        var code = String(section.code || "").toUpperCase();
        var title = String(section.title || "");
        if (code === "ACTIVITY" || code === "GEAR" || code === "INSURANCE" || code === "TRADE") {
          return false;
        }
        if (title.indexOf("出行必备") >= 0 || title.indexOf("户外保险") >= 0) {
          return false;
        }
        return true;
      });
    }
  }

  $done({ body: JSON.stringify(parsed) });
})();
