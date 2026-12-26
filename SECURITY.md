# Security policy

Hollow UI is a library of React components. It runs inside the application that installs it, makes no network
request, stores nothing and never inserts raw HTML.

## Reporting a vulnerability

Please **do not disclose a security problem publicly**. Report it privately, [on GitHub](https://github.com/ordreth/hollow/security/advisories/new) or by
e-mail to **contact@ordreth.com**. Include:

- what you found and where (the component, the props, the steps);
- what an attacker needs, and what they gain;
- the package version or the date you copied the files, the React version, the bundler and the browser or WebView.

Keep the details out of public places until a fix is out. This is a small project: expect a first answer within
about a week. A fix for a confirmed problem is prepared in private, the reporter is credited unless they prefer not
to be, and a note is published with the release that fixes it.

## Scope

In scope: the code of this package, copied or installed, and the gallery at ordreth.com/hollow. Out of scope: vulnerabilities of third-party packages (report them to their
authors), of the browser or WebView, and of the application that uses the components.

## Supported versions

Only the latest source gets fixes; no version has been published yet. Files you copied do not update themselves:
take them again to get a fix.

## Messages that claim to be from Ordreth

We only write from **contact@ordreth.com** and never ask for passwords, payments or for you to install something from
a link.
