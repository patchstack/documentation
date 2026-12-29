---
title: "Packages"
excerpt: "The npm packages a Patchstack for JavaScript app has installed, which are vulnerable, and how close each vulnerability is to code the app runs."
hidden: false
createdAt: "Thu Aug 27 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Tue Dec 29 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 2
  label: "Packages"
---

The **Packages** tab lists every npm package the app has installed, with its version and whether Patchstack knows of a vulnerability in it. It answers "what is installed right now" — for "when did this arrive", see [Deploy history](/patchstack-app/patchstack-for-javascript/deploy-history/).

The list comes from the dependency manifest the connector sends during your build, so it includes transitive dependencies, not only the ones named in your `package.json`.

Click the **Package**, **Vulnerabilities** or **Version** header to sort the list, and again to reverse it. The sort covers the whole list, not only the page you are on, so on an app with hundreds of packages the first page really is the first of them all.

## Which scan the list comes from

A line above this list, and above the vulnerabilities on the app's **Overview** tab, names the build the packages came from and when they were scanned: *From production build 59e73517fc20, scanned Dec 29, 2026, 09:37 AM.* If you just deployed a fix, compare that date with your deploy to see whether the list includes it.

A notice below the line tells you when a fixed vulnerability may still be listed, and what to change:

| Notice | Why | What to do |
|--------|-----|------------|
| **This list may be out of date** | Your latest build had no API key, so it could not send its packages. The list shows the last full scan. | Set `PATCHSTACK_API_KEY` where your app is built, then redeploy. |
| **Fixed vulnerabilities may still be listed** | Your builds are not marked as production, so Patchstack cannot tell which one is live. | Set `PATCHSTACK_ENVIRONMENT=production` where your app is built, then redeploy. |

Set these on the machine or service that runs your production build, for example your CI system or your own server. Keep the API key secret, and do not set `PATCHSTACK_ENVIRONMENT=production` on your own computer.

## Reachability

A modern app installs hundreds of packages it never calls. A vulnerability in one of those is not the same problem as a vulnerability in a package your request handlers use directly, and treating them alike buries the second under the first.

If you have uploaded an [attack-surface map](/patchstack-app/patchstack-for-javascript/attack-surface/), Patchstack labels each finding with how close it is to code your app actually runs:

| Verdict | What it means |
|---------|---------------|
| **Reachable** | A path through your code reaches this package at a point Patchstack can model, on evidence strong enough to generate a protection rule pinned to that location. |
| **API called** | Your app calls one of this package's functions. Package-level, not advisory-level: it means you use the package, not necessarily the vulnerable function. |
| **Imported** | Your app imports the package. Nothing is claimed about whether the vulnerable code is reached — usually there is no model of it, so Patchstack did not look. |
| **Not imported** | The package is absent from a complete inventory of what your app imports. It arrived as somebody else's dependency. |
| **Unknown** | No map has been uploaded, or the map is too old or too incomplete to answer. |

Read these as a prioritization order, not a verdict on exploitability.

**"Not imported" is not an all-clear.** It is the only negative verdict here, and it still only says your own code does not import the package — a framework you do use can call it on your behalf. Treat it as "look at this last", not "ignore this".

**"Unknown" is deliberately distinct from "not imported".** Absence is only evidence when the inventory is known to be complete. When Patchstack cannot tell, it says so rather than guessing in your favor.

One limitation worth knowing: the dependency manifest and the attack-surface map are uploaded separately, and nothing currently ties them to the same build. A verdict is computed against the most recent map Patchstack holds, which may describe an older build than the manifest that produced the finding. Each verdict records which map revision answered it.

## Whether you are protected

A list of vulnerabilities reads as a list of things to do, which is wrong when Patchstack is already blocking attacks on them. A summary above the table says which of three states the app is in:

| State | What it means |
|-------|---------------|
| **No known vulnerabilities** | Nothing installed matches a vulnerability Patchstack knows about. |
| **Mitigated** | Every vulnerable package is covered by a virtual patch the runtime guard is serving. Attacks are blocked; there is nothing you need to do right now. |
| **Not mitigated** | At least one vulnerable package has no virtual patch behind it, or protection is switched off for the app. |

Individual rows say the same thing: a package covered by a virtual patch shows **Mitigated** in place of its patch priority, and its version is no longer shown in red. The priority and severity move into the tooltip, along with a reminder of what mitigation does and does not do.

"Mitigated" is a claim about what the guard is actually serving, not about what rules exist. A rule for an advisory only counts once a blocking bundle containing it has been delivered to your app — so an app running in detect-only mode, or one that has not yet fetched its rules, is not reported as mitigated.

When Patchstack cannot reach its vulnerability database it says nothing rather than reassuring you. An empty result from a check that failed looks the same as an empty result from a check that passed, so the summary withholds "no known vulnerabilities" and "mitigated" until the check has actually answered for every package.

## Acting on a vulnerable package

You are not exposed while you decide. The [runtime guard](/getting-started/installing-patchstack/installing-on-javascript-node-projects/) blocks attempts to exploit a known vulnerability in a package you have installed, so a finding here is something to schedule rather than something to drop everything for.

**When Patchstack has no rule for it.** Not every advisory has a virtual patch, and switching protection on cannot block one that does not. Open the vulnerability from the app's own page: with protection on, it says *Protection is on, but there is no rule for this vulnerability yet.* To block it before you can upgrade, select **Write a custom rule (advanced)**. It opens the **Custom rules** section of the app's Protection tab, where you match the request parameter the attack uses and set the rule to **Block**. When Patchstack has a rule that your app has not fetched yet, the panel says it will be deployed on the next sync instead.

**When no rule is possible.** Some vulnerabilities cannot be blocked by a rule at all, including a custom one. The panel then shows **No rule possible** and says *Protection is on, but no rule can block this vulnerability.* Update or remove the package instead.

**Mitigated is not fixed.** A virtual patch blocks attempts to exploit the vulnerability. The vulnerable version is still installed, and the advisory still applies to it. It is a stopgap that buys you time, not a substitute for the upgrade.

Upgrading the package is the fix. Patchstack shows the version that resolves the advisory for the version you have installed, so you can pick a target.

**The upgrade is made in your own project, not from Patchstack.** Patchstack reads your dependency manifest; it does not write to your repository or trigger builds on the platform your app was built with. Change the version where your project lives — your repository, or your AI builder's own package view — and redeploy. The next build's manifest is what clears the finding here.

**Let your AI assistant make the change.** Open a vulnerability from the app's own page and select **Copy update prompt to resolve** (**Copy prompt for your AI assistant** when no fixed version exists), then paste the prompt into the assistant that builds your app (Lovable, Bolt, v0, Claude Code and so on). When a fixed version exists, the prompt asks the assistant to update that package in place to it, without swapping it for a different library, and to check that the app still builds; you republish when you are ready. When no fixed version has been released, the prompt asks the assistant where the package is used and whether it could be removed or replaced, and to change nothing until you answer.

**Fix several at once.** On the app's **Overview**, tick the vulnerabilities you want to fix and select **Copy update prompt**. You get one prompt for all of them, with one update per package. Packages with no fixed version are listed apart, and the prompt asks the assistant not to change those yet.

## Why a package can appear twice

npm allows the same package to be installed at more than one version at once, when two dependencies need incompatible versions. When that happens the package appears once per installed version, because the vulnerability status of each version is genuinely different.

## Exporting the list (SBOM)

The **SBOM** button at the top of the app's page hands you the same inventory as a file. Press it and Patchstack first explains what the file is; the download sits inside that explanation.

A software bill of materials is a list of every package an application is built from, with the exact version of each one. People ask for it in three situations:

- **Security questionnaires.** Enterprise customers and compliance frameworks increasingly ask suppliers for this file by name.
- **Reacting to news.** When a package is reported vulnerable, searching the file for its name tells you whether it affects you.
- **Keeping a record.** The file names the build it was taken from, so you can tell what a given release shipped with.

The export is a JSON file holding the app's identity, the build it came from, and every package name and version in that build — the complete manifest, not the page of it you happen to be looking at. It contains nothing about your source code or your visitors.

An app that has never reported a build has nothing to export yet. Deploy once with [`@patchstack/connect`](/getting-started/installing-patchstack/installing-on-javascript-node-projects/) installed and the list appears.
