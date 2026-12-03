---
title: "Patchstack MCP server"
description: "Connect an AI app such as Claude Code to the Patchstack vulnerability database and to the sites in your Patchstack account."
sidebar:
  hidden: true
pagefind: false
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex
---

_The Patchstack MCP server is in early access. It only works for accounts that Patchstack has enabled._

The Patchstack MCP server lets an AI app look up vulnerabilities and read your Patchstack account. You ask in plain language, for example "Is this plugin version vulnerable?" or "Which of my sites have vulnerabilities?". The app calls the server and answers from Patchstack data.

You can use any app that supports remote MCP servers. This page shows Claude Code.

## Get access

Early access is switched on per account. If it is not on for yours, connecting fails with a "not enabled for this account" message. Contact Patchstack support at [support@patchstack.com](mailto:support@patchstack.com) to ask for access.

## Connect Claude Code

The server address is:

```
https://api.patchstack.com/mcp
```

1. Add the server:

   ```bash
   claude mcp add --transport http patchstack https://api.patchstack.com/mcp
   ```

   Add `--scope user` to use it in all your projects. Without it, the server is only available in the current project.

2. Start Claude Code and run `/mcp`.
3. Select **patchstack** and follow the sign-in steps in your browser.
4. Sign in to Patchstack if asked, then approve the connection.

Claude Code keeps the connection and renews it for you. You can also copy the command and server address from [Settings > Integrations](https://app.patchstack.com/settings/integrations) in the Patchstack app, in the **MCP server** section. The section only shows for accounts with early access.

To check the connection, run `claude mcp list`. To remove the server, run `claude mcp logout patchstack` and then `claude mcp remove patchstack`.

Other apps work the same way: add the server address, then sign in to Patchstack when the app asks. Steps differ by app, so see its own documentation.

## Access and permissions

The connection acts as you. It sees the sites your Patchstack user can see, and nothing else.

When you approve a connection, the app asks for one of two permissions:

| Permission | What it allows |
|---|---|
| `mcp:read` | Look up vulnerabilities and read your sites. |
| `mcp:write` | Everything in `mcp:read`, plus adding sites. |

If an app names neither permission, it gets both. With read-only permission, tools that add sites are refused.

### Disconnect an app

Open [Settings > Integrations](https://app.patchstack.com/settings/integrations) in the Patchstack app. In the **MCP server** section, under **Connected apps**, select **Disconnect** next to the app. It loses access. To connect it again, sign in again.

## Tools

Your AI app picks the tool that fits your question. You do not call them yourself.

### Look up vulnerabilities

These tools read the Patchstack vulnerability database. They do not change your account.

| Tool | What it does | Reads or changes |
|---|---|---|
| `patchstack_check_product` | Checks one plugin, theme or package, by its exact name and version, for known vulnerabilities. | Reads |
| `patchstack_batch_check` | Checks up to 50 products at once. Also accepts the output of `wp plugin list` and `wp theme list`. | Reads |
| `patchstack_get_vulnerability` | Gets the details of one vulnerability by its Patchstack ID or CVE. | Reads |
| `patchstack_search` | Searches vulnerabilities by keyword, CVE, GHSA or part of a product name. | Reads |
| `patchstack_get_latest` | Lists the most recent WordPress vulnerabilities. | Reads |

### Check a project's dependencies

These tools check the dependencies of a code project. They only check what you send them.

| Tool | What it does | Reads or changes |
|---|---|---|
| `patchstack_parse_package_json` | Reads `package.json` or `package-lock.json` and checks the npm packages. | Reads |
| `patchstack_parse_composer` | Reads `composer.json` or `composer.lock` and checks the PHP packages. | Reads |
| `patchstack_build_manifest` | Checks a flat list of dependencies you pass in, such as `{"lodash": "^4.17.21"}`. | Reads |

### Your sites

| Tool | What it does | Reads or changes |
|---|---|---|
| `patchstack_list_user_websites` | Lists the sites in your account. | Reads |
| `patchstack_check_site_exists` | Checks whether a site URL is in your account. It never adds the site. | Reads |
| `patchstack_complete_check` | Finds a site by URL and suggests next steps for checking the project. It never adds the site. | Reads |
| `patchstack_get_site_status` | Shows whether a site is connected, when it last synced, whether protection is on, and how many components are vulnerable or outdated. | Reads |
| `patchstack_get_site_vulnerabilities` | Lists the vulnerabilities Patchstack found on a site. The site must be connected. | Reads |
| `patchstack_save_config` | Returns the content of a `patchstack.json` file that holds a site ID, so a later session knows which site the project is. | Reads |
| `patchstack_add_site` | Adds one or more sites to your account. | Changes |
| `patchstack_connect_wp_site` | Adds a WordPress site if needed, and gives you the command that installs the Patchstack plugin and a link to the license key. | Changes |

Site tools accept a site URL or a site ID. The app only adds a site when you ask it to. `patchstack_connect_wp_site` does not run the install command for you, and the license key never goes into the chat. You copy it from the Patchstack app.

## Limits and plans

| Limit | Value |
|---|---|
| Requests | 120 per minute for your account, across all connected apps. |
| Products in one `patchstack_batch_check` | 50. Up to 100 plugins and 100 themes from `wp` lists. |
| Dependencies in one call | 5,000. |
| File content in one call | 1,000,000 characters. |
| Sites per page in `patchstack_list_user_websites` | 100 by default, up to 1,000. |
| Entries from `patchstack_get_latest` | 20 by default, up to 100. |
| Vulnerabilities from `patchstack_get_site_vulnerabilities` | 100. The result says when the list is cut short. |

Access tokens last one hour and Claude Code renews them. If renewing fails, sign in again.

Adding sites follows the same rules as adding them in the Patchstack app, including your plan's site limit and your role on the account.

### Vulnerability fields

Every account gets the core fields of a vulnerability: ID, title, CVE, GHSA, affected product, fixed version, severity and score, weakness type, disclosure date, and whether it is exploited. Full vulnerability details need an enterprise Threat Intelligence API plan.

## Troubleshooting

### "MCP access is in early access and is not enabled for this account yet"

Early access is not on for your account. Contact Patchstack support at [support@patchstack.com](mailto:support@patchstack.com) to request it. This can appear when you sign in or on the first call. If it is on and you still see it, check that you signed in with the right Patchstack account.

### "Token has expired" or "Invalid token"

The connection expired or was disconnected. In Claude Code, run `/mcp`, select **patchstack** and sign in again. If you disconnected the app in Patchstack, you must sign in again too. On sign-in you can also see "Refresh token is invalid or expired", which means the same.

### "Authentication required"

The app sent no sign-in details. Run `/mcp` and sign in. If the server is not listed, add it again with the command above.

### "Rate limit exceeded"

The message reads "MCP server allows 120 requests per minute." Wait a minute and ask again. All apps connected to your account share this limit.

### Only some of my sites show up

`patchstack_list_user_websites` returns one page of sites. The result has a `next_cursor` value. If it is not empty, more sites follow, and the app has to ask for the next page with that value. If the app stops after the first page, ask it to continue until the cursor is empty. The result also shows `total_sites`, so you can compare it with the number returned.

If the app reports "The cursor is not valid", ask it to start from the first page again.

### The site vulnerability list looks short

`patchstack_get_site_vulnerabilities` returns up to 100 vulnerabilities. The result is marked as truncated when there are more. Open the site in the Patchstack app to see them all.

### "No site matching ... is in your Patchstack account"

The URL or ID does not match a site you can see. Check it with `patchstack_list_user_websites`. To add the site, ask the app to add it.

### "Maximum 5000 dependencies can be checked per request"

The list is too long. Split it into several calls. For a large lock file, ask the app to pass the dependencies as a list instead of the whole file.

### "... is larger than 1,000,000 characters"

The file is too large to send as content. Ask the app to pass the dependencies as a list instead.

### "This API key is read-only and cannot perform write operations"

The connection has read-only permission, so it cannot add sites. Disconnect the app, connect it again, and approve write access.

### The server does not show up or fails to start

Run `claude mcp list` and check that the address is `https://api.patchstack.com/mcp` and the transport is `http`. Remove it with `claude mcp remove patchstack` and add it again.
