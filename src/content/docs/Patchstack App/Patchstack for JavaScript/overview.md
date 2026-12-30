---
title: "Patchstack for JavaScript sites overview"
excerpt: "How JavaScript and Node.js apps appear in the Patchstack App, and how they differ from WordPress sites."
hidden: false
createdAt: "Thu Aug 27 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Tue Dec 22 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 1
  label: "Patchstack for JavaScript overview"
---

**Patchstack for JavaScript** is how Patchstack monitors JavaScript and Node.js applications. Where a WordPress site is monitored by the Patchstack plugin running inside WordPress, a Patchstack for JavaScript site is monitored by [`@patchstack/connect`](/getting-started/installing-patchstack/installing-on-javascript-node-projects/), an npm package that runs during your build.

That difference in mechanism is why a Patchstack for JavaScript site's dashboard does not look like a WordPress site's. This page explains what you get instead.

## Getting a site into the dashboard

Install Connect in your project and run `setup`. The first scan creates the site for you — there is no "add site" step to do first, and no API key to paste. If your coding assistant refuses to run the install or `setup`, run the command yourself — see [My AI assistant blocked a Connect command](/getting-started/installing-patchstack/ai-assistant-blocked-a-command/).

The site starts out **unclaimed**: it is being monitored, but it is not attached to anyone's account, so nobody can see its reports. `setup` prints a dashboard link. Open it, sign in, and the site attaches to your account. If you lose the link, `npx @patchstack/connect status` prints it again.

Starting from the app can skip that step: tick **Connect this website to my account automatically** under **Sites → Add site → AI-built** and the message it gives you carries a token for your account, so a site created with it is attached from its first scan and shows up in the app on its own. See [Install with an AI assistant](/getting-started/installing-patchstack/installing-on-javascript-node-projects/#install-with-an-ai-assistant).

An unclaimed site that nobody ever claims is cleaned up after a reminder period, so claim it while you are thinking about it.

## What the tabs show

A Patchstack for JavaScript site gets a smaller set of tabs than a WordPress site, because several of them describe things only WordPress has.

| Tab | What it tells you |
|-----|-------------------|
| **Overview** | What Patchstack does for the app right now, up to three exploitable vulnerabilities to fix first and what to do about each, whether protection is active, the vulnerabilities found in this app's dependencies, and how many packages are installed. |
| **[Packages](/patchstack-app/patchstack-for-javascript/packages/)** | Every npm package the app has installed, which are vulnerable, and how close each vulnerability is to code the app actually runs. |
| **Activity** | The app's [deploy history](/patchstack-app/patchstack-for-javascript/deploy-history/): what each build changed about the installed packages, and whether it brought in anything already known to be vulnerable. |
| **[Attack surface](/patchstack-app/patchstack-for-javascript/attack-surface/)** | The app's entry points, the inputs they read, and where those inputs can reach. Populated by the map that `setup` and production builds upload. |
| **Protection** | Rules protecting the app's vulnerable packages at runtime, and what they have matched. |
| **Settings** | Site name, group, uninstall steps, and removal. |

Hardening and Users are WordPress-only and do not appear. The Activity tab exists for both, but shows different things: a WordPress site's activity log, or a Patchstack for JavaScript app's deploy history. Reports currently cover WordPress sites; a Patchstack for JavaScript site's security-report page hides the sections that do not apply.

## Application status

The **Status** tab shows where the app is in its life, from set up to protected, and what that verdict rests on. The chip beside the site name is its short form and links to it, so the Overview stays a dashboard.

Apps built in a hosted builder, such as Lovable, Bolt, v0 or Replit, say **publish** where this page says **deploy**: **Published**, **Needs publishing**, **Not published yet** and **Publish first**, for example. An app whose builder Patchstack does not know also says publish until something is live, unless it has only run on a developer's machine.

The headline is one of:

- **Configured locally** — Patchstack is set up in the app's working tree and its packages were scanned on a developer's machine. Nothing has been deployed with it yet. This is what a fresh `setup` produces, and it is not a connected site: nothing is live.
- **Sandbox only** — builds have been reported from a hosted builder's sandbox, and nothing has gone to production.
- **Not deployed yet** — the app was added but no build has reported at all.
- **Needs deploying** — a newer build has been scanned than the one the live site is serving.
- **Deployed** — the live site is running a build Patchstack scanned. The date is when the build was seen to change on the live site; where nothing has changed under observation, it is the build time, labeled as such. A production build that reports itself from a hosting platform's own production build (Netlify, Vercel, Cloudflare and the others Connect recognizes) also reads as **Deployed**, dated by the build, until the live page confirms it.
- **Deploy reported** — a production build reported itself, but the live page has not been seen running it. This happens in two cases. Patchstack has read the page since the report and it is not running that build: either nothing has been published yet, or the build went out without its marker. Or the label was assumed from the project's builder rather than read from a platform: Lovable and Replit build the app for the preview and for publishing alike, so a build on its own is not proof of a publish. The first visit or scheduled check that finds the build live turns this into **Deployed**.
- **Deployed without Patchstack** — the live site is running a build that was never scanned. Run the build again with `@patchstack/connect` installed.
- **Live, build unverified** — the widget is checking in from the site's address, but the page carries no build marker, so nothing says which build is running. This is what a build made on your own machine looks like once it is uploaded by hand: Connect only stamps the marker on a build it can tell is a deployment. Build for publishing with `PATCHSTACK_ENVIRONMENT=production`, or run `npx @patchstack/connect mark-build --production` before uploading, and the next deploy reads as **Deployed**.
- **Deploy state unknown** — production builds exist, but nothing current says which one is live.

Next to the headline, **Reporting from** names the environment Patchstack last heard from — *local machine*, *sandbox*, or *production*. **Built with** names the builder when one was recognized, and **Hosted on** names the platform serving the site (Netlify, Vercel, Cloudflare, DigitalOcean, AWS, GitHub Pages and others), as read from the build's own environment and confirmed from the live page's response headers. The four stages below them (**Configured**, **Deployed**, **Monitoring**, **Protection**) are each graded from what was actually observed, with its timestamp. A stage is not ticked because a later one is: an app can be live without a production scan, and the card says so. The **Protection** stage is ticked when protection is on for the site, whether through the per-site add-on or a plan that protects every site, and the app is deployed. A plan that includes protection does not tick it while the app has only been scanned on your machine or built in a sandbox — the same rule the Protection card and the widget use.

### Live site activity

Under the status card, **Live site activity** shows how often the site has been heard from over the last seven days, hour by hour, in your local time. Each cell is one hour; the deeper the green, the more check-ins in that hour. A check-in is a visitor's browser running the widget on the live site, or Patchstack's own scheduled read of the page. An outlined cell marks an hour in which a build reported its packages. Hover a cell for the exact counts.

The headline above the grid says when the site was last heard from and by which witness, and reads **Checking in** while the last check-in is under an hour old. The grid is the difference between a site with visitors and one somebody opened once: the status card can say the site was seen five minutes ago, but only the grid can say whether that was the first time this week or the four-hundredth. Check-ins are kept for 30 days.

Under the grid, **Recent builds** lists each build that reported its packages this week, newest first: the environment Connect said it ran in, what decided a production label (the platform's own variables, an assumption from the project's builder, or `PATCHSTACK_ENVIRONMENT`), the build id, and whether a visitor's widget or Patchstack's own page read has since seen that build on the live site. That last column is the difference between a build and a deploy. A hosted builder's sandbox preview can keep reporting while it runs, without you building anything. Repeated sandbox reports of the same packages are listed as one row, although the **Builds** count above the grid can be higher than the number of rows. Nothing in the list names a machine, a person, a path or a branch: Connect reports only the label and how it decided it.

Every status that is not the finished one names the next step. For a locally configured app that is: add `PATCHSTACK_API_KEY` to the hosting platform's environment, commit the generated changes, and deploy. An app made in Lovable, Replit, Bolt or a similar builder needs no key: commit the changes and publish. Expand **What this is based on** to see every signal behind the verdict — a scan on a developer machine, a production build, the widget checking in from the live site, Patchstack's own fetch of the page — with where each came from and when.

When a site moves — hosting from Netlify to Vercel, or builder from Lovable to GoDaddy — the move is recorded with both ends, the date and which witness saw it, and listed on the tab. The current platform alone would never say the site had changed.

A deploy that was scanned before it went out, but not by the build that shipped it, still reads as **Deployed**: the build's fingerprint in the served page proves it. The next step then asks you to add `PATCHSTACK_API_KEY` to the hosting environment, so every future deploy reports its own build rather than relying on a scan made elsewhere. An app published from a builder gets no next step here: the builder publishes without the key, and its workspace sends the package list.

### Apps you only run on your own machine

You do not have to deploy an app to have its dependencies checked. An app that only runs on your machine stays **Configured locally**: its packages and their vulnerabilities are listed, and they are updated by a full install (`npm install` with no package name), a build, or `npx @patchstack/connect scan`. Adding a single package with npm or pnpm does not send the new list, so run `scan` afterwards. It never counts as deployed, so the Protection card does not show **Active**. There is nothing to fix unless you meant to publish the app.

## Connected, scanned, and synced

The site header shows **Last scan** — when Connect last sent a dependency manifest. This moves when you build or run a full install (adding a single package with npm or pnpm does not move it), and it is how old the package data on the page is.

Hover it and Patchstack also tells you when it last had any contact with the site, whenever that is much more recent than the scan. The two differ because Patchstack learns about a Patchstack for JavaScript site from more than one signal. Connect reports at build time. The Patchstack Connector in your served pages checks in when a visitor loads the site, which is how Patchstack knows the app is actually live and running the build you last reported. Patchstack also re-fetches the published page on a schedule to confirm the widget is still there. And where runtime protection runs on the app's server, the running app fetches its protection rules every few minutes.

An app that builds rarely but gets traffic will show an old scan time and recent contact. That is normal, not a fault.

Because the widget check-in runs in a public page, Patchstack treats it as corroboration rather than proof — a site's connection status is derived from what can be verified, not from the check-in alone. What makes a check-in verifiable is the build fingerprint it carries: when that matches the build Connect last reported, it says a real browser loaded a page from that build, and Patchstack counts the app as connected even if its own re-fetch of the page came back with nothing recognizable.

That happens more often than you might expect. Patchstack's re-fetch reads the HTML the server sends, so on an app that renders its markup in the browser — most React and Vue projects, and the default on the sandbox domains builders serve previews from — there is nothing in that HTML for it to find. The check-in from inside the page is the signal that settles it, and it arrives on its own whenever the site is loaded. You should not have to press anything to keep an app that is running and reporting from reading as out of sync.

### Apps with few or no visitors

An API, an internal tool or a new app can go days without a visitor. If runtime protection runs on its server, that does not make it **Unresponsive**: each time the running app fetches its protection rules, Patchstack counts it as contact.

Two things to know:

- Fetching rules keeps an app connected, but does not connect it the first time. Patchstack must first have heard from the app another way, such as a build reporting its packages.
- If the app fetches rules with its site key, the fetch counts only when it comes from a build Patchstack has seen live or received as a production build. A developer's machine can hold the same key, so running the app locally does not keep the live app connected.

An app without runtime protection on its server still relies on builds, visitors and the scheduled page fetch. If it has none of those for 3 days, it reads as **Unresponsive**.

A static app, one with no server, is the exception. It has nothing running that can report in, so it is never counted as **Unresponsive** for being quiet. After a day without contact its **Last sync** turns amber and stays amber, and Patchstack keeps checking its packages. It is counted as **Unresponsive** only when the Patchstack package is reported as removed.

## When the site was last deployed

Beside those timestamps, a Patchstack for JavaScript site's header carries a **deploy status**. Building and deploying are separate events, and Patchstack tracks them separately.

Connect's `mark-build` step stamps each build's fingerprint into the HTML it publishes. Patchstack reads that fingerprint back off the live site — from the widget when a visitor loads a page, and from its own scheduled fetch of the published page — and compares it against the builds you have reported. A preview of the app runs the same build, so a check-in from one is not counted as the live site: a builder's editor preview (Lovable, Bolt, Replit) or a host's deploy preview (Netlify). When the address Patchstack has on file is a preview, it moves to the published address the first time the widget sees a scanned build there, or when a build reports the published address (set `url` in `.patchstackrc.json`). Patchstack's scheduled check reads only the address on file, so on a site with few visitors, setting `url` is what lets the deploy be confirmed. That comparison is what the status says out loud:

| Status | What it means |
|--------|---------------|
| **Deployed \<when\>** | The build serving traffic is the one Patchstack scanned. |
| **Last build \<when\>** | The same, except nobody has seen this app change build since Patchstack started watching. The time shown is when the build ran, not when it went live. |
| **Deploy reported** | A production build reported itself, but the live page has not been seen running it — either the page was read since and is not running it, or the label was assumed from the project's builder. Publish if you have not, or open the published site once so the widget can confirm the build. Opening the app's preview does not count. |
| **Needs deploying** | A newer build was scanned, but the live site is still serving an older one. Deploy to put it live. |
| **Deployed without Patchstack** | The live site is running a build Patchstack never scanned — the build ran without Connect. Run the build again with `@patchstack/connect` so its packages get checked. |
| **Live, build unverified** | The widget is checking in from the site's address, but the page carries no build marker, so nothing can say which build is live. Typically a build made on a developer's machine and uploaded by hand. Build with `PATCHSTACK_ENVIRONMENT=production`, or run `mark-build --production` before uploading. |
| **Sandbox only** | Builds have been reported, but only from a sandbox. Nothing has gone to production yet. |
| **Build environment** | This site is a build environment rather than a live one. Deploys are tracked on the production site it belongs to. |
| **Deploy state unknown** | Nothing current names the live build — usually a site with no traffic that Patchstack also cannot fetch. |

**Needs deploying** is the one worth acting on. The vulnerabilities Patchstack lists are the ones in the build it scanned; if that build never shipped, neither did the fixes in it.

The status also appears in the Patchstack Connector's owner panel, under the sync line — useful, because you are standing on the live site when you read it there.

While the newest build has not been seen on the live site — the app is configured locally, only sandbox builds exist, a production build reported itself without confirmation, or a newer build is waiting to go out — the owner panel carries a short reminder to publish the app so Patchstack runs on the live site. It is a statement, not a publish button: nothing is published for you. It goes away on its own once a check-in or page read finds the new build live, and returns if a later build is scanned and not shipped.

### How quickly it updates

A deploy shows up as soon as something sees it. A site with traffic reports within the hour, from the first visitor to load a page on the new build. A site without traffic waits for the scheduled fetch of the published page, which runs daily for production sites.

Patchstack only dates a deploy it actually witnessed — one known build handing over to another. The first build it ever sees is left undated, because an app that has been live for months would otherwise read as deployed today.

## Protection

Reporting your dependencies tells you what is vulnerable. The **runtime guard** installed by `setup` is what stops those vulnerabilities being exploited while you upgrade — the JavaScript equivalent of the virtual patching Patchstack applies to WordPress sites.

The guard fetches the rules Patchstack generated for the vulnerable packages this site actually has, and reports every rule that matched, including matches it allowed through. A new rule starts in detect-only mode and begins blocking once the evidence justifies it, so protection does not arrive as a wall of false positives.

### What is active right now

The card at the top of the **Overview** tab says what Patchstack currently does for the app:

- **Monitors** is how many packages are checked for known vulnerabilities.
- **Rules** is how many protection rules the app received on its last counted check. See [what the rule count means](#what-the-rule-count-means).
- **Blocks** says whether attacks that match those rules are stopped. Without protection they are detected, but still reach the app.

The line under them names the next step, such as publishing the app or enabling protection. An app that protection cannot run on has no **Rules** entry. **Hide** folds the card down to its headline, and **Show** opens it again. The card is not shown once Connect has been removed from the project.

### Is the guard getting its rules?

Under the status cards, the **Status** tab says when the app's guard last fetched its rules and how many it was given, for example "fetched protection rules 3 minutes ago · 12 rules". There is one line for each credential the guard can use:

- **With the site key** — a guard that holds the site's API key: your workspace, or a server where you set `PATCHSTACK_API_KEY`.
- **App without the site key (read-only credential)** — an app deployed without the key, such as a hosted builder's published app. Connect ships it a read-only credential that can fetch this site's rules and nothing else, so new rules reach it within minutes without a rebuild. A guard on this credential cannot report detections.

A guard checks for new rules every few minutes, and the time is recorded at most every 15 minutes, or sooner when the number of rules changes. A line turns amber after 45 minutes without a fetch: the app may be stopped, asleep, or missing its credential. **Your app has not fetched protection rules from Patchstack yet** means no guard has asked so far.

#### Last seen and Rules last synced

The **App connection** card on the **Overview** tab shows two times, because they measure different things:

- **Last seen** is the last time Patchstack heard from the app in any way it counts as contact: a build, a visitor, its own check of the page, or a rules fetch from the live app.
- **Rules last synced** is the last time the app fetched its protection rules. It is missing when the app has never fetched any.

An older **Last seen** next to a recent **Rules last synced** is not a fault: the app is still getting its rules.

#### What the rule count means

The number of rules is how many Patchstack handed to the app's guard: rules for the vulnerabilities in your packages, Live hardening rules and your own custom rules. You see it on the **Status** tab, on the **Protection** page, as **Rules delivered** in the Patchstack Connector, and as "protection rules from Patchstack" in the `setup` summary. It is not a count of vulnerabilities or of blocked attacks, and it does not by itself mean that those rules are blocking. An app with no server has no guard to hand rules to, so `setup` leaves the number out.

Runtime protection on a production Patchstack for JavaScript app is a paid feature. See [The runtime guard](/getting-started/installing-patchstack/installing-on-javascript-node-projects/) for what `setup` installs and which frameworks are wired automatically.

### When protection shows as Active

The Protection card and the widget show **Active** (on an app's card, **Protection active**) only for a live app: protection is on for the site and Patchstack has seen the live app. A build scanned on your own machine (the *local machine* environment, shown as **Configured locally**) or only built as a preview (*sandbox*) is not live. Visits from `localhost` and other addresses only your machine can reach never count as the live site.

Before that, what you see depends on the guard:

- **Protected in preview** — protection is on your plan and the app's guard has fetched its rules in the last three hours, for example in your builder's preview. Your live app is not covered yet: publish (or deploy) to protect it. If your build has reported that it went live, or you marked it as production with `PATCHSTACK_ENVIRONMENT`, and Patchstack has not seen it, the card says so instead.
- **Not seen live yet** — protection is on your plan and you marked the build as production with `PATCHSTACK_ENVIRONMENT`, but Patchstack has not seen the live app or heard from its guard recently. The widget shows **Protection pending**. Open your live site once, or wait for the daily check.
- **Waiting for publish** or **Waiting for deployment** — no guard is running yet. The card is gray rather than red: nothing is live, so nothing is exposed. The widget shows **Not published** or **Not deployed**.

If your plan includes protection, it starts on its own once the app is live; there is nothing to switch on. "Protected in preview" does not mean that every vulnerability on the app has a rule.

Until the first publish, the widget opens on its **Sandbox** view. Its count reads "Current version has N exploitable vulnerabilities": these are what the build already carries, not something Patchstack or publishing adds.

### When protection is not offered

The guard screens requests, so it needs a request path to sit on. Some apps have none, and the Status tab and the Protection card say so instead of offering protection:

- **Monitoring** — the app builds a static site (Eleventy, Gatsby, Docusaurus, VitePress, a SvelteKit site with the static adapter, and similar) and nothing in it receives a request. Dependency monitoring and the Patchstack Connector still apply; runtime protection does not. `setup` installs nothing for it on such a project, and `protect --check` reports the capability as not applicable rather than as failing. Protection becomes available if the app later gains a server or edge request path. The dashboard and the widget show this in gray, with the line *No server to protect. We still check your packages.* The **Custom rules** section is hidden, because there is no server for a rule to run on. If you already pay for protection on such an app, its switch stays on the **Sites** page so you can turn it off.
- **Deploy first** — the app has not been deployed with Patchstack yet and protection is not on your plan. Protection is verified against a live site, so deploy, then enable it.

The card names what the verdict is based on: the attack-surface map's analysis of the source where the app has reported one, otherwise the packages in its newest build.

## Removing a site

The **Settings** tab has a **Remove Patchstack from this app** card that links to the [uninstall steps](https://app.patchstack.com/uninstall), with a message you can paste to your AI assistant.

Run `npx @patchstack/connect uninstall` in the project before deleting anything locally — it needs the site's credential, so it has to run while that credential still exists. A claimed site is flagged for you to confirm in the dashboard; an unclaimed one is deleted outright.

If you remove the package without that step, Patchstack finds out the next time it re-checks the published page, and the site is marked disconnected rather than removed. The full checklist is in [Uninstalling](/getting-started/installing-patchstack/installing-on-javascript-node-projects/#uninstalling).
