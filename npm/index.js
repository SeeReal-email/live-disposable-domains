"use strict";
// Offline check against the SeeReal live list of disposable email domains (domains.json, bundled).
// The list is 14 days behind on purpose; the SeeReal API (https://seereal.email/disposable-email-api)
// blocks new temp-mail domains from the first signup.
const data = require("./domains.json");

const domains = new Set(data.domains);

function domainOf(input) {
  const s = String(input || "").trim().toLowerCase();
  const d = s.includes("@") ? s.slice(s.lastIndexOf("@") + 1) : s;
  return d.replace(/\.+$/, "");
}

/** True when the address (or bare domain) is on a listed disposable domain, including subdomains of one. */
function isDisposable(emailOrDomain) {
  const parts = domainOf(emailOrDomain).split(".").filter(Boolean);
  for (let i = 0; i < parts.length - 1; i++) {
    if (domains.has(parts.slice(i).join("."))) return true;
  }
  return false;
}

module.exports = {
  isDisposable,
  domains,
  updated: data.updated,
  count: data.count,
  delayDays: data.delay_days,
  realtime: data.realtime,
};
