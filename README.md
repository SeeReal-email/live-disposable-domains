# Live disposable email domains

A list of throwaway email domains that **can still receive mail today**. Updated every day.

Most disposable-domain lists only ever add. Temp-mail services register cheap domains, use them until sites start
blocking them, then drop them and move on. So a list that has been kept for years is mostly a record of domains
that used to work, and it misses the new ones.

This list is the other way round: every day each domain gets a fresh mail-server lookup, and only the ones that
still work stay on it.

| | Today (2026-12-15) |
|---|---|
| Known throwaway domains | 241,010 |
| No mail server (MX record) anymore | 176,404 (73%) |
| **On this list** | **59,816** |
| Newer than 14 days (blocked by the API, not on this list yet) | 2,370 |

## Files

- [`domains.txt`](domains.txt): one domain per line, sorted
- [`domains.json`](domains.json): `{"updated": "...", "count": ..., "domains": [...]}`
- [`stats.json`](stats.json): the numbers above

Raw link for your code:

```
https://raw.githubusercontent.com/SeeReal-email/live-disposable-domains/main/domains.txt
```

## Use it

Check the part after the `@`, and the parent domain too (`x.mailinator.com` -> `mailinator.com`).

```js
const res = await fetch("https://raw.githubusercontent.com/SeeReal-email/live-disposable-domains/main/domains.txt");
const blocked = new Set((await res.text()).split("\n").filter(Boolean));

function isDisposable(email) {
  const parts = email.split("@").pop().toLowerCase().split(".");
  for (let i = 0; i < parts.length - 1; i++) {
    if (blocked.has(parts.slice(i).join("."))) return true;
  }
  return false;
}
```

```python
import urllib.request

blocked = set(urllib.request.urlopen(
    "https://raw.githubusercontent.com/SeeReal-email/live-disposable-domains/main/domains.txt"
).read().decode().split())

def is_disposable(email: str) -> bool:
    parts = email.rsplit("@", 1)[-1].lower().split(".")
    return any(".".join(parts[i:]) in blocked for i in range(len(parts) - 1))
```

Load the list once and refresh it daily. Don't fetch it on every signup.

## How it's made

- **Sources:** domains from the big public lists, domains that temp-mail sites hand out (we watch hundreds of
  them), and domains we found ourselves by following where temp-mail services send their mail.
- **Alive:** a fresh MX lookup every day. No mail server, no entry.
- **Checked:** every domain is checked against the [SeeReal](https://seereal.email) engine, so privacy relays
  (Apple Hide My Email, DuckDuckGo, Firefox Relay), big mail providers and universities never end up here.
- **Extra care for popular sites:** a domain that's also a well-known website only stays if several public lists
  agree it's temp mail.
- **Not included:** inboxes for AI agents. They're real, working mailboxes, not throwaway ones.
- **14-day delay:** a domain joins this list 14 days after we first see it. That's still far quicker than the big
  lists: in [our study](https://seereal.email/en/blog/disposable-email-domains-study-2026), 97% of new temp-mail
  domains were on none of them after two weeks.

## Wrong entry?

If a real domain ended up here, [open an issue](../../issues/new) or write to silas@seereal.email. We remove it the
same day.

## What a list can't do

Temp-mail services add new domains every day, and most fake signups happen in a domain's first days, before any list
has it. This list gets a domain after 14 days. The [SeeReal API](https://seereal.email/disposable-email-api) blocks
it on day one, because it checks where a domain's mail goes instead of looking it up in a list. It also suggests
fixes for typos like `gmial.com`.

## License

Free to use, also commercially, to protect your own app, website or mailing list, and in open-source plugins that
people install for their own signups. Not allowed without asking: using it to build or feed a service that checks
email addresses or domains for others (temp-mail detection, email verification, fraud scoring), or republishing it
as your own list. Details in [LICENSE](LICENSE). Questions: silas@seereal.email.
