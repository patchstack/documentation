---
title: "Deploy history"
excerpt: "A per-build changelog of what each deploy added, removed or moved in a Patchstack for JavaScript app's dependencies."
hidden: false
createdAt: "Thu Aug 27 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Mon Dec 28 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 3
  label: "Deploy history"
---

**Deploy history** turns the manifests your builds report into a changelog: for each build, what it added, what it removed, what changed version, and whether anything it brought in was already known to be vulnerable.

You find it on the app's [**Activity**](/patchstack-app/site-dashboard/activity/) tab, together with the threats Patchstack blocked and the vulnerabilities it found.

The [Packages](/patchstack-app/patchstack-for-javascript/packages/) tab answers "what is installed now". It cannot answer "when did this arrive" — which is the question that matters when an app's dependencies were chosen by an AI coding tool rather than picked deliberately.

## Reading a build

Each build has a row: when it ran, its checksum, and a summary such as *2 changes · 481 packages*. Under it, one row per package the build changed:

| Event | Meaning |
|-------|---------|
| **Installed** | The package, or one more version of it, was not installed before this build. |
| **Updated** | The package moved to a higher version. |
| **Downgraded** | The package moved to a lower version. |
| **Removed** | The package was installed before this build and is not now. |
| **Detected** | A vulnerability that this build brought in. |
| **Resolved** | A vulnerability that this build got rid of. |

A build that changed many packages shows the first 10. Click **Show … more changes** for the rest.

The first recorded build is the starting point. It says *First recorded build* and does not list its packages, because an initial scan would otherwise bury every real change beneath it.

## Vulnerabilities under a build

A vulnerability goes under a build when Patchstack found it, or found it gone, right after that build. So it tells you something specific: this deploy is what brought the problem in, or what fixed it.

A vulnerability that was published later, about a package that was already installed, has a row of its own.

## Which build is live

The build your visitors get right now is marked **Live build**. Builds after it are not published yet. What they would change is shown above the list, under **Unpublished changes**, and the site header shows the same number. See [when the site was last deployed](/patchstack-app/patchstack-for-javascript/overview/#when-the-site-was-last-deployed).

## Exporting

Click **Export** to download the activity as a CSV file or to have it sent by email. See [Exporting activity](/patchstack-app/site-dashboard/activity/#exporting-activity).

## Environments

Builds are grouped by environment, and a build is only ever compared against the build before it **in the same environment**.

This matters if you scan from more than one place. Production and sandbox builds interleave freely in time, so diffing across them would report your sandbox package set as production churn and vice versa. Keeping the lineages separate is what makes the diff mean anything.

The list follows the environment of the live build. An app without a live build shows its production builds, and an app that only ever scans from a sandbox shows those.

You can set the environment a scan reports as with `PATCHSTACK_ENVIRONMENT`, or `environment` in `.patchstackrc.json`. When nothing sets it, the scan reports where it ran. A build your hosting platform makes for its production deployment reports `production`, and so does a CI build of your production branch (`main`, `master`, `production`, `prod`, `release` or `live` on GitHub Actions, GitLab CI, Cloudflare Pages, AWS Amplify and similar). A preview, a pull-request build or a build of any other branch reports `sandbox`. A scan on a developer's machine, or in a CI runner Patchstack cannot place, reports `local`. Local builds are kept as their own lineage too, so the packages you tried on a laptop never show up as production churn.

## When it is empty

"No builds recorded yet" means the app has not reported a package manifest. Run a build, or run `npx @patchstack/connect scan` directly, and the first entry appears as a baseline.
