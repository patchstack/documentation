---
title: "Activity"

excerpt: "See what happened on a site in one list, and export it as a CSV file"
hidden: false
createdAt: "Mon Aug 08 2022 13:05:55 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Mon Dec 28 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 3.4
---
The **Activity** page shows what happened on a site in one list, newest first. To open it, go to **Sites** > **yourdomain.com** > **Activity** in Patchstack App.

## What is on the list

| Group | WordPress and Drupal sites | JavaScript apps |
|-------|----------------------------|-----------------|
| **Vulnerabilities** | Detected, mitigated, resolved | The same |
| **Threats blocked** | RapidMitigate, community IP, hardening, custom rules | The same |
| **Packages** | Installed, updated, downgraded, removed, activated, deactivated | Installed, updated, downgraded and removed, listed under the [build](/patchstack-app/patchstack-for-javascript/deploy-history/) that changed them |
| **Users** | Logins, failed logins, users created, updated and deleted, password resets | Not recorded |
| **Content** | Posts, media, settings, comments | Not recorded |

Users and content come from the activity log of the WordPress plugin. They are empty on a site without that plugin, and while the log is switched off. Their times are shown as the site logged them, in the site's own time zone.

Each entry says when it happened, what it was about, who or what did it, and where it came from. IP addresses are shortened. Hover over one to see the full address and the country.

Package changes on WordPress and Drupal sites are listed from the day Patchstack started recording them. Earlier ones are missing. A change made outside Patchstack is noticed at the next sync, so its time can be later than the change itself.

## Finding an entry

- Click a group to show or hide it, or open its menu to pick single kinds. **Content** is off until you turn it on, because edits and comments can bury everything else on a busy site.
- Pick a period.
- Search for a rule, a package or a user name.

The list goes back 10,000 entries. To see older ones, pick an earlier period.

Blocked threats, users and content go back 12 months, or 24 months on Enterprise. We keep your site's activity while the site is in your Patchstack account. When you remove the site or delete your account, its activity is deleted too. The same happens when your account is deleted [after your plan ended](/patchstack-app/account-settings/account-subscription/#when-your-plan-ends).

## Choosing what WordPress logs

On a WordPress site, click **Logging** to choose what the plugin records:

1. Enable / disable the activity log  
   _Disabling it helps on sites with a lot of activity, such as a shop that imports thousands of products. The log in the site's database can otherwise become too large._
2. Enable / disable logging the failed logins  
   _The legacy failed-login setting is retained for compatibility. In the current plugin, failed-login audit events follow the main activity logger; this switch does not control login-ban enforcement._
3. Enable / disable uploading the failed login logs to Patchstack  
   _This sends the failed logins from the site to Patchstack App._

The switches are read from the site itself, so it has to be reachable.

## Exporting activity

Click **Export** to get the activity of the site as a CSV file, which opens in Excel, Google Sheets and similar programs.

- **Download now** saves the file to your computer.
- **Save schedule** sends it by email: once, every week, every month, or every so many days. Each email covers the days since the one before it.

Under **Send to** you can pick people who have access to the site, and add other addresses, such as your client's. Only the account owner and admins can pick other people from the list. Up to 10 people can receive one export, and a site can have 10 exports. Someone who loses access to the site stops receiving it.

An address you typed keeps receiving the export until you take it off, or until its owner clicks **Stop them** in the email. After that, the address can't be added to any activity export of your account again. An account can send a limited number of these emails to typed addresses per day: 10 for each site, and at least 50.

Under **Include** you choose which entries are in the file. **Mask IP addresses** shortens them, and is on unless you turn it off.

A file holds up to 50,000 entries. If there are more, the oldest are left out and the last line says so.

To change, pause or delete a scheduled export, open the site's **Activity** page or go to [**Reports** > **Scheduled reports**](/patchstack-app/reports/scheduling-reports/).

An export stops when the person who last saved it loses access to the site or is removed from the team. The app marks it as stopped. To start it again, switch it on or save it, and it continues under your name.

## Local logging and login bans

The optional IP-based login ban has its own setting and local counters. It continues to work when activity logging or failed-login uploads are disabled. Ban evidence is retained while needed, so a successful log upload does not remove an active ban. See [Login protection](/patchstack-app/site-dashboard/hardening/app-hardening-login-protection/).

Local logs waiting for the API are different from activity already stored in Patchstack App. The plugin retries failed delivery, but cleans up undelivered activity and firewall entries older than seven days, except records still needed to enforce a ban. This cleanup also applies to a backlog present before upgrading; it does not delete activity already received by the App.
