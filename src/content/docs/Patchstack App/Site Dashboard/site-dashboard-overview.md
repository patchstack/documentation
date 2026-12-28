---
title: "Overview"
excerpt: ""
hidden: false
createdAt: "Wed Aug 03 2022 12:00:20 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Wed Jan 24 2024 13:53:45 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 3
---
To see data about a specific site, navigate to **Sites** > **yourdomain.com** in Patchstack App.

![](@images/patchstack-site-overview.png)

**Site dashboard** shows you the following, general overview of your site:

* An overview and search of the current vulnerabilities - read more about the <a href="/patchstack-app/dashboard/#vulnerability-information-and-filtering" target="_blank">vulnerability details and searching here</a>
* How many attacks on your site have been blocked within a certain time period
* How many software components have been installed on your site; how many of these components are vulnerable; how many are outdated

### Resolved vulnerabilities

A vulnerability is resolved when it is no longer on your site, because the package was updated or removed.

* The **Vulnerabilities** card shows how many have been resolved on this site, next to the number the site has now. The count is hidden until there is at least one.
* Click **Resolved** above the vulnerability list to see them, with the date each one was detected and the date it was resolved.
* Click a vulnerability in that list to open its details. A green notice at the top says when it was resolved.

If the same vulnerability comes back, for example because an older version of the package was installed again, it returns to the main list.
