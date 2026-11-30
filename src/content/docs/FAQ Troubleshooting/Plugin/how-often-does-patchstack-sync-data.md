---
title: "How often does Patchstack sync with my site?"

excerpt: ""
hidden: false
metadata: 
  image: []
  robots: "index"
createdAt: "Thu May 9 2024 07:23:00 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Thu May 9 2024 07:23:00 GMT+0000 (Coordinated Universal Time)"
---

## WordPress

**Logs** are synced every 15 minutes (activity and protection logs)

**Firewall rules** (mitigation rules and Community IP blocklist) are synced every hour

**Software data** is synced twice a day at random times. Also the software data is synced every time when you update, activate, deactivate, delete any plugin/theme in your WordPress admin

**Ping** - your site is pinged by Patchstack every 3 hours to check if it is still properly connected to the Patchstack App

**Status of subscription** is automatically synced twice a day, to check if your license is still valid.

## Drupal

The Drupal connector runs its scheduled tasks through Drupal cron. The intervals below are approximate. When the API connection is working, the connector attempts due tasks on the next cron run.

| Task | Typical interval |
| --- | --- |
| Firewall log uploads on sites with active protection | About 30 minutes |
| Mitigation rule refresh on sites with active protection | About 3 hours |
| Installed software inventory and license checks | About 12 hours |
| Connection heartbeat | About 1 hour |

See the **Scheduled Tasks** panel in **Patchstack settings** for your site's schedule. [Configure Drupal cron](/patchstack-plugin/patchstack-connector/how-to-install-on-drupal/#cron-and-troubleshooting)
