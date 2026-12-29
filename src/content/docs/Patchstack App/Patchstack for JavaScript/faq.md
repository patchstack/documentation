---
title: "Patchstack for JavaScript FAQ"
excerpt: "Short answers about installing Patchstack in a JavaScript or AI-built app, what it sees, and how protection behaves."
hidden: false
createdAt: "Mon Dec 28 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Mon Dec 28 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 5
  label: "FAQ"
---

Short answers to common questions about Patchstack for JavaScript and AI-built apps. For the full install steps, see [Installing on JavaScript / Node.js projects](/getting-started/installing-patchstack/installing-on-javascript-node-projects/).

## Install and setup

### What does the install prompt do?

It tells your AI assistant what you are authorizing: the package, the build hooks, the runtime protection edits, a structural map of the app (not its source code), rule retrieval, and reports of the requests that rules match or block. It then asks the assistant to run `setup`.

You can paste the prompt into a notes app and read it before you use it. [The prompt](/getting-started/installing-patchstack/installing-on-javascript-node-projects/#the-prompt) is explained part by part on the install page.

### Does it change how I build?

No. Your build command and dev scripts stay the same. `setup` does edit your project: it adds scans around the install and the production build in `package.json`, and a guard in your server code. See [What `setup` changes](/getting-started/installing-patchstack/installing-on-javascript-node-projects/#what-setup-changes) for the full list.

### Do you need access to my CI/CD pipeline?

No. The scans are part of your `package.json` scripts, so your pipeline runs them as part of the normal build. Patchstack never needs credentials to your CI/CD. On a host you manage, you add one secret yourself, `PATCHSTACK_API_KEY`. Lovable, Replit, Bolt and similar builders need no key.

### Do you support Python, Rust, Go, PHP or Laravel?

Not yet. Patchstack Connect reads JavaScript and Node.js lockfiles. Other stacks are on the roadmap. WordPress sites are covered by the [Patchstack plugin](/patchstack-plugin/plugin-introduction/).

### How do I uninstall it?

Follow the steps in [Uninstalling](/getting-started/installing-patchstack/installing-on-javascript-node-projects/#uninstalling), or ask your AI assistant to follow them. Removing the package is not enough on its own: the scripts, the guard, the widget tag and any `PATCHSTACK_*` variables on your host need to go too.

## Privacy and data

### Do you see my code?

No. Patchstack receives package names and versions, and a structural map of the app: routes, input names, the packages behind them, and relative file and line locations. It never receives source code. See [Security and data handling](/getting-started/installing-patchstack/installing-on-javascript-node-projects/#security-and-data-handling) for everything that is sent.

### Do you inspect every request?

The guard checks requests locally, inside your app, on the server code it is wired into. Your traffic does not pass through Patchstack. Patchstack only gets a report when a rule matches or blocks a request.

## Protection

### Why sign up if the scan already finds the vulnerabilities?

The scan tells you what is vulnerable. It does not stop anything. Connecting the site to an account shows you the details, and a plan with protection turns on the rules that block exploit attempts on your live app and stop secrets from leaking in responses.

### Does it fix the vulnerable package?

No. Patchstack blocks attempts to exploit the vulnerability, which gives you time to update the package when it suits you. You still need to update it.

### What happens if Patchstack goes down?

Your app keeps serving, and the guard keeps using the last rules it received. If the guard cannot evaluate a rule, it lets the request through rather than taking your app offline.

### Do rules update automatically?

Yes. While your app is serving traffic, the guard checks for new rules about every 30 seconds. You do not need to rebuild or redeploy.

## Programs

### Do you offer a referral reward?

Yes. Send a friend your personal link from **Settings → Referrals**. They get credit off their first bill, and you get credit once they have paid and the money-back period has ended. The Referrals page shows the current amounts.

### Do you have a bug bounty for npm packages, like the one for WordPress?

Yes. The bug bounty program accepts reports for JavaScript and npm packages. Read [the announcement](https://patchstack.com/articles/beyond-wordpress-patchstack-bug-bounty-program-expands-to-javascript-npm/) and the [guidelines and rules](https://patchstack.com/articles/bug-bounty-guidelines-rules) for what is in scope.
