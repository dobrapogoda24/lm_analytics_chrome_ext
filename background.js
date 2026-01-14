const COOKIE_NAME = "analytics_opt_out";
const COOKIE_VALUE = "1";
const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

function setOptOutCookie(url) {
  try {
    const u = new URL(url);

    if (u.protocol !== "http:" && u.protocol !== "https:") return;

    chrome.cookies.set({
      url: `${u.protocol}//${u.hostname}`,
      name: COOKIE_NAME,
      value: COOKIE_VALUE,
      path: "/",
      expirationDate: Math.floor(Date.now() / 1000) + TEN_YEARS
    });
  } catch (_) {
    // ignore invalid URLs
  }
}

chrome.runtime.onInstalled.addListener(() => {
  console.log("LM Analytics Opt-Out installed");
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    setOptOutCookie(tab.url);
  }
});
