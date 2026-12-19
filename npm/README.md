# @seereal/disposable-domains

A disposable email domains list (temp mail, burner and throwaway addresses) as an npm package. Only domains that
still receive mail, checked every day, published every week.

Most disposable-email lists only ever grow, so most of what's on them can't even receive mail anymore. This one
only keeps domains that still have a working mail server. It comes from the
[SeeReal live list](https://github.com/SeeReal-email/live-disposable-domains).

```
npm install @seereal/disposable-domains
```

```js
import { isDisposable } from "@seereal/disposable-domains";

isDisposable("jane@mailinator.com"); // true
isDisposable("x.mailinator.com");    // true, subdomains count too
isDisposable("jane@gmail.com");      // false
```

CommonJS works too: `const { isDisposable } = require("@seereal/disposable-domains")`.

You also get `domains` (a Set of every domain), `count` and `updated` (the date of the list in this version).

## The catch: 14 days

New temp-mail domains land on this list 14 days after we first see them. Most fake signups happen in a domain's
first days, so for real-time protection use the [SeeReal API](https://seereal.email/disposable-email-api): it blocks
them from the first signup, catches typos like `gmial.com` and lets privacy relays through.
[Free key](https://seereal.email/get-key), no card.

## A real domain ended up in here?

[Open an issue](https://github.com/SeeReal-email/live-disposable-domains/issues) or email silas@seereal.email and
it's off the list the same day.

## License

Free to use, also commercially, to protect your own app, website or mailing list. Not allowed without asking: using
it to build or feed a service that checks email addresses or domains for others, or republishing it as your own
list. Details in [LICENSE](LICENSE).
