---
title: "Patchstack protection modules"

excerpt: "Patchstack provides managed modules which you can enable on your site."
hidden: false
createdAt: "Fri Nov 17 2023 10:20:26 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Thu Jan 18 2024 14:22:20 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 5.10
---
## Introduction

Patchstack modules are modules managed by us and regularly updated to contain the latest RapidMitigate rule definitions. Below contain the modules which you can enable on your sites with a description about its functionality.

<a id="vpatches"></a>

### RapidMitigate

This module contains all the RapidMitigate rules that protect you against plugin, theme and WordPress vulnerabilities for which we generated a RapidMitigate rule. These RapidMitigate rules match against specific conditions in the request to ensure a as low as possible false positive rate.

For example, a RapidMitigate rule for a plugin vulnerability which allows someone to export all orders due to the plugin not implementing proper authorization checks may contain the following conditions:

- If the requesting URL contains /wp-admin/index.php?export_orders=1
- AND
- If the current authenticated user is not a Shop Manager or Administrator
- THEN
- Block request

This allows us to block specific attacks without it affecting users who still may need to access the ability to export orders.

<a id="advanced-hardening"></a>

### Live hardening

This module contains protection rules that protect you against commonly seen attacks that target WordPress sites. Some examples of the protection rules that are part of this module are listed below. All of them are not executed against users who are logged in as administrator.

These protection rules could cause false positives with remote WordPress management tools, in particular the protection rules that block settings from being changed by unauthenticated users.

- Block file uploads containing .php and .html extensions.
  - These attacks attempt to upload .php backdoors to gain full access to your site.
- Block requests that contain wp-config.php anywhere in the URL or form payload.
  - These attacks attempt to read or write to your wp-config.php file to steal your WordPress salts and database information.
- Block requests that contain default_role and administrator.
  - These attacks attempt to change the default registration role to administrator so new accounts are immediately granted the administrator privilege.
- Block requests that contain users_can_register.
  - These attacks attempt to enable the registration feature by setting the users_can_register WordPress option to 1. Malicious people usually do this together with changing the default registration role.
- Block requests that contain \_capabilities and administrator.
  - These attacks attempt a user to change their own privilege from a lower privilege, such as subscriber, to that of an administrator.
- Block requests that contain wp_is_mobile in the browser user agent (spoofed).
  - At one point a large number of premium plugins/themes from a vendor contained a backdoor that got triggered with this string in the user agent. We block attacks if this is present.

### Community IP Blocklist

Community IP blocklist blocks access to IP addresses which are known to exploit vulnerabilities. This module contributes threat data back to the Patchstack network.

**When an IP is added**

The blocklist is built from firewall activity across the entire Patchstack network, not from any single site. An IP address is added when it triggers Patchstack's firewall rules **25 or more times within the past month** across all protected sites. Because the list is shared, once an IP passes that threshold it is blocked on every site that has the Community IP blocklist module enabled.

**Safeguards against false positives**

To avoid blocking legitimate traffic, several categories of IP address are automatically excluded from the blocklist, including:

- Private and reserved IP ranges
- Patchstack's own infrastructure and scanning IPs
- Major search engine crawlers (such as Google and Bing)
- Well-known content delivery networks and monitoring services

**How long an IP stays on the list**

Entries are not permanent. The blocklist is rebuilt regularly from recent activity, so an IP that stops triggering firewall rules automatically drops off once it no longer meets the threshold within the trailing one-month window — roughly **30 days** after its last malicious activity.
