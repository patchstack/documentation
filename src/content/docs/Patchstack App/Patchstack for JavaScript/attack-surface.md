---
title: "Attack surface"
excerpt: "A map of a Patchstack for JavaScript app's entry points, the inputs they read and where those inputs can reach — and what Patchstack does with it."
hidden: false
createdAt: "Thu Aug 27 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Tue Dec 29 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 4
  label: "Attack surface"
---

The **Attack surface** tab describes the shape of your application: its entry points, the inputs each one reads, the sensitive actions those inputs can reach, and which of those links Patchstack could actually prove. A sensitive action is something risky your code does, such as running a database query, sending a web request, or reading and writing files.

It is the input to two things you see elsewhere — the reachability verdicts on [Packages](/patchstack-app/patchstack-for-javascript/packages/), and the protection rules Patchstack can pin to a specific place in your app rather than applying broadly.

## Reading the map

Read the **Map** tab from left to right: where visitors reach your app, what they can send, what your code does with it, and which package does the work. Click a box or a line for details.

- **Red line**: visitor data can reach a vulnerable package. Fix these first.
- **Green shield**: a rule is set to block attacks on that line.
- **Amber shield**: a rule is watching that line, but not blocking yet.

The map comes from your last build. It does not show whether protection is on in your live app.

## Uploading a map

This tab is empty until a map is uploaded. `setup` uploads one, and the build hooks it adds upload a new one before each production build. To upload one yourself:

```bash
npx @patchstack/connect map --upload
```

Without `--upload` the command prints the map as JSON instead, so you can see exactly what would be sent before sending anything.

The analysis uses your project's own TypeScript and reads source only. No source code leaves the machine — what is uploaded is the structure it found: routes, input names, the kinds of operation reachable from them.

## Revisions

Maps are kept as revisions. Uploading an identical map updates the current revision's timestamp; uploading a changed one is stored alongside the previous. The header shows which revision you are reading. **About this build**, at the bottom of the page, shows the framework and analyzer that produced it, when it was first reported, and when it was last seen unchanged.

## What the map claims, and what it does not

This is best-effort static analysis. It reports the surface it **detected**, and it is explicit about its own gaps rather than presenting a partial picture as a complete one:

- Links between an input and a sensitive action are marked **proven** or **unproven**. A proven link is one the analyzer traced; an unproven one is a suspicion it could not establish.
- **Analysis coverage** and **analyzer notes** record what could not be modeled — dynamic property access, computed `require`, reflection, and similar patterns that no amount of parsing resolves.
- A dependency inventory that could not be completed says **"This inventory is incomplete"** rather than quietly reporting fewer dependencies.

That last point is what keeps the [reachability verdicts](/patchstack-app/patchstack-for-javascript/packages/#reachability) honest. "Not imported" is only claimed against an inventory known to be complete; otherwise the verdict is "unknown".

## Rule readiness and inputs a rule cannot target

**Rule readiness** shows how much of the surface is described precisely enough for Patchstack to generate a protection rule aimed at one endpoint, rather than a broad rule applied to the whole app.

**Inputs a rule cannot target** are inputs the analyzer found, but could not tell exactly where they arrive in a request. They are still shown. They just cannot get a rule of their own yet, and the **Rule gaps** tab gives the reason for each one.

## Rule detections

The same tab shows what the [runtime guard](/getting-started/installing-patchstack/installing-on-javascript-node-projects/) has matched: every rule that fired, including matches it allowed through rather than blocked.

Detections that were not blocked are the useful part. A newly generated rule starts in detect-only mode, and these entries are the evidence used to decide whether it should start blocking — so you can see what a rule would have done before it does it.
