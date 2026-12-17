# live-disposable-domains

Throwaway email domains that still work. Checked every day.

Most disposable-email lists only ever grow. Temp-mail sites burn through domains, the old ones die, and nobody takes
them off. So most of what's on those lists can't even receive mail anymore. We look up every domain's mail server
each day and keep only the ones that still have one.

> **2,538 brand-new domains are waiting out a 14-day delay right now.** They land here on day 14.
> The [SeeReal API](https://seereal.email/disposable-email-api) blocks them the first time someone signs up with one.
> [Free key](https://seereal.email/get-key), no card.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="chart-dark.svg">
  <img src="chart.svg" width="840" alt="59,958 of 241,328 known throwaway domains are on the list; 73% have no mail server left">
</picture>

## Get it

```
https://app.seereal.email/live-list/domains.txt
```

That's the official URL to sync from, same file as in this repo and updated every day. The copy here on GitHub
(`https://raw.githubusercontent.com/SeeReal-email/live-disposable-domains/main/domains.txt`) works too.

On npm, with an offline `isDisposable()` (published every week):

```
npm install @seereal/disposable-domains
```

- [`domains.txt`](domains.txt): one domain per line, sorted
- [`domains.json`](domains.json): same list, plus the date and the count
- [`stats.json`](stats.json): the numbers behind the chart

## Use it

Check the part after the `@`, and its parent domains too (`x.mailinator.com` is caught through `mailinator.com`).

```js
const res = await fetch("https://app.seereal.email/live-list/domains.txt");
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
    "https://app.seereal.email/live-list/domains.txt"
).read().decode().split())

def is_disposable(email: str) -> bool:
    parts = email.rsplit("@", 1)[-1].lower().split(".")
    return any(".".join(parts[i:]) in blocked for i in range(len(parts) - 1))
```

Download it once and refresh it once a day. Please don't fetch it on every signup.

## Where it comes from

- the big public lists
- domains that temp-mail sites hand out (we watch a few hundred of those sites)
- domains we find by following where temp-mail services send their mail

Every domain also goes through the [SeeReal](https://seereal.email) engine before it lands here, so privacy relays
(Apple Hide My Email, DuckDuckGo, Firefox Relay), normal providers like Gmail, and universities stay out. A domain
that's also a popular website only stays if several public lists agree it's temp mail. Inboxes for AI agents aren't
on here either, since those are real mailboxes.

New domains show up here 14 days after we first see them. The SeeReal API blocks them from day one, which matters
because most fake signups happen in a domain's first days. Even with the delay this list is quicker than the big
ones: in [our study](https://seereal.email/en/blog/disposable-email-domains-study-2026), 97% of new temp-mail domains
still weren't on any of them after two weeks.

## Using it?

If this list runs in your signup form, tell me ([open an issue](../../issues/new) or email silas@seereal.email).
I'd love to know who uses it, and I'll add you here if you want.

## A real domain ended up in here?

[Open an issue](../../issues/new) or email silas@seereal.email and we'll take it off the same day.

## License

Free to use, also commercially, to protect your own app, website or mailing list, and in open-source plugins that
people install for their own signups. Not allowed without asking: using it to build or feed a service that checks
email addresses or domains for others (temp-mail detection, email verification, fraud scoring), or republishing it
as your own list. Details in [LICENSE](LICENSE). Questions: silas@seereal.email.
