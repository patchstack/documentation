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

The Patchstack MCP server lets an AI app look up vulnerabilities and read your Patchstack account. You ask in plain language, for example "Is this plugin version vulnerable?" or "Which of my sites have vulnerabilities?". The app calls the server and answers from Patchstack data.

You can use any app that supports remote MCP servers.

## Get access

The Patchstack MCP server is in early access. If it is not on for your account, connecting fails with a "not enabled for this account" message.

:::note
Contact Patchstack support at [support@patchstack.com](mailto:support@patchstack.com) to ask for access.
:::

## Setup

Every app connects the same way: add the server URL, then sign in to Patchstack in your browser and approve the request. Use the copy button to copy the URL.

```text
https://api.patchstack.com/mcp
```

The steps for each supported app are below. Other apps that support remote MCP servers with OAuth sign-in can work too. If sign-in fails with "invalid_redirect_uri", the app is not supported yet. Tell Patchstack support which app you use.

### Sign in to Patchstack

Each app opens a Patchstack page that asks you to approve the connection. It shows the app's name, where it returns to, and what it can do. Check that you are signed in to the right Patchstack account, then select **Authorize**.

![The Patchstack authorization request, listing what the app will be able to do, with Deny and Authorize buttons](@images/mcp-consent.png)

### Claude Code

Run:

```bash
claude mcp add --transport http patchstack https://api.patchstack.com/mcp
```

Then run `/mcp` in Claude Code, select **patchstack** and sign in to Patchstack in your browser.

### Claude (claude.ai and Claude Desktop)

1. Open **Plugins** in Claude. **Settings > Connectors** opens the same page.
2. Select **Add**, then **Add custom connector**.
3. Enter `Patchstack` as the name and `https://api.patchstack.com/mcp` as the URL, then select **Add**.
4. Select **Connect** next to Patchstack and sign in to Patchstack.

On Team and Enterprise plans, only an Owner can add a custom connector. If **Add custom connector** is greyed out, ask an Owner to add Patchstack for your organization. Each member then selects **Connect** and signs in with their own Patchstack account.

### ChatGPT

Custom MCP servers work in ChatGPT on the web.

1. Open **Plugins** in ChatGPT.
2. Select the plus button, then **Add custom MCP server**.
3. Enter `Patchstack` as the name and `https://api.patchstack.com/mcp` as the URL. Choose OAuth for authentication.
4. Read the warning, check **I understand and want to continue**, and select **Create as a plugin**.
5. Sign in to Patchstack when ChatGPT asks.
6. In a new chat, type `@` and select Patchstack.

In Business, Enterprise and Edu workspaces, an admin must allow **Create plugins with MCPs** in the workspace settings. In Business workspaces, only admins and owners can add the server.

### Amp

1. Open Amp's settings, then **Workspace Settings** to add Patchstack for everyone in the workspace, or **Personal Settings** for yourself only. Under **Integrations & MCP**, select **Add MCP Server**.
2. Paste `https://api.patchstack.com/mcp` as the server URL. Enter `Patchstack` as the name and `patchstack` as the ID. Amp shows **OAuth Detected**. Select **Connect**.

   ![The Add MCP Server form in Amp with the Patchstack URL, name and ID, and OAuth detected](@images/mcp-amp-1-add-server.png)

3. Sign in to Patchstack. In a workspace, each member signs in with their own Patchstack account.

### Grok Build

Add the server once in the Grok Build dashboard. Your agents can then use it.

1. Open **Plugins** in the Grok Build dashboard. Select **Create**, then **Custom MCP**.

   ![The Grok Build Plugins page with the Create menu open on Custom MCP](@images/mcp-grok-1-create.png)

2. Enter `patchstack` as the name, keep the **HTTP** transport, and enter `https://api.patchstack.com/mcp` as the URL. Leave the OAuth client fields empty. Select **Add server**.

   ![The Add MCP server form in Grok Build with the Patchstack name and URL filled in](@images/mcp-grok-2-form.png)

3. Under **Requires attention**, select **Authenticate** next to patchstack and sign in to Patchstack.

   ![The patchstack server marked Needs authentication, with an Authenticate button](@images/mcp-grok-3-authenticate.png)

4. When the dot next to patchstack turns green, the server is connected.

   ![The patchstack server listed under Your servers with a green dot](@images/mcp-grok-4-connected.png)

### Lovable

1. Open **Connectors** in Lovable. Select **Add custom**, then **MCP server**.

   ![The Lovable Connectors window with the Add custom menu open on MCP server](@images/mcp-lovable-1-add-custom.png)

2. Enter `Patchstack` as the server name and `https://api.patchstack.com/mcp` as the server URL. Keep **OAuth (default)** and choose who can see the server. Select **Add & authorize**.

   ![The Add MCP server form in Lovable with the Patchstack name and URL and OAuth selected](@images/mcp-lovable-2-form.png)

3. Sign in to Patchstack. Lovable shows Patchstack as **Connected**.

   ![Patchstack shown as Connected in Lovable, with read-only tools set to Always allow and write tools set to Ask each time](@images/mcp-lovable-3-connected.png)

Lovable asks you before each tool that can change your account, such as adding a site. You can change that under **Manage my agent's permissions**.

### v0

1. Open **Plugins** in v0 and select the **MCP** filter. Select **Connect custom**.
2. Enter `Patchstack` as the name and `https://api.patchstack.com/mcp` as the URL. Under **Authentication**, select **OAuth**, then **Authorize**.

   ![The Add Custom MCP Connection form in v0 with the Patchstack name and URL and OAuth selected](@images/mcp-v0-2-form.png)

3. Sign in to Patchstack.

### VS Code

These steps work in VS Code and in VS Code for the web (vscode.dev). Using the tools needs GitHub Copilot Chat in agent mode.

1. Open the Command Palette and run **MCP: Add Server...**.

   ![The VS Code Command Palette with MCP: Add Server selected](@images/mcp-vscode-1-add-server.png)

2. Choose **HTTP (HTTP or Server-Sent Events)**.

   ![The list of MCP server types with HTTP selected](@images/mcp-vscode-2-http.png)

3. Enter `https://api.patchstack.com/mcp` as the server URL. Then enter `patchstack` as the server ID, and choose **Global** to use it in every workspace.

   ![The Enter Server URL box with the Patchstack MCP URL](@images/mcp-vscode-3-url.png)

4. VS Code adds the server to `mcp.json` and starts it. Sign in to Patchstack when VS Code asks.

The entry in `mcp.json` looks like this:

```json
{
  "servers": {
    "patchstack": {
      "url": "https://api.patchstack.com/mcp",
      "type": "http"
    }
  }
}
```

## Access and permissions

The connection acts as you. It sees the sites your Patchstack user can see, and nothing else.

When you sign in, Patchstack shows what the app is asking to do. Every app can:

- Look up and search Patchstack vulnerability data.
- Check your project's packages for known vulnerabilities.
- See the sites in your account, their status and the vulnerabilities found on them.

If the app asks for write access, it can also:

- Add new sites to your account.
- Connect WordPress sites to Patchstack.

Without write access, it cannot add or connect sites.

### Disconnect an app

Open [Settings > Integrations](https://app.patchstack.com/settings/integrations) in the Patchstack app. In the **MCP server** section, under **Connected apps**, select **Disconnect** next to the app. It loses access. To connect it again, sign in again.

Changing or resetting your Patchstack password disconnects every app. Sign in again in each one.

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
| `patchstack_get_config_file` | Returns the content of a `patchstack.json` file that holds a site ID, so a later session knows which site the project is. | Reads |
| `patchstack_add_site` | Adds one or more sites to your account. | Changes |
| `patchstack_connect_wp_site` | Adds a WordPress site if needed, and gives you the command that installs the Patchstack plugin and a link to the license key. | Changes |

Site tools accept a site URL or a site ID. The app only adds a site when you ask it to. `patchstack_connect_wp_site` does not run the install command for you, and the license key never goes into the chat. You copy it from the Patchstack app.

## Limits and plans

| Limit | Value |
|---|---|
| Requests | 120 per minute for your account, across all connected apps. |
| Products in one `patchstack_batch_check` | 50. Up to 100 plugins and 100 themes from `wp` lists. |
| Vulnerabilities from `patchstack_get_site_vulnerabilities` | 100. The result says when the list is cut short. |

If you are signed out, sign in again.

Adding sites follows the same rules as adding them in the Patchstack app, including your plan's site limit and your role on the account.

### Vulnerability fields

Every account gets the core fields of a vulnerability: ID, title, CVE, GHSA, affected product, fixed version, severity and score, weakness type, disclosure date, and whether it is exploited. Full vulnerability details need an enterprise Threat Intelligence API plan.

## Troubleshooting

### "MCP access is in early access and is not enabled for this account yet"

Early access is not on for your account. Contact Patchstack support at [support@patchstack.com](mailto:support@patchstack.com) to request it. This can appear when you sign in or on the first call. If it is on and you still see it, check that you signed in with the right Patchstack account.

### "Token has expired" or "Invalid token"

The connection expired or was disconnected. Sign in again from your app: in Claude Code, run `/mcp` and select **patchstack**; in other apps, reconnect Patchstack where you added it. If you disconnected the app in Patchstack, or changed or reset your Patchstack password, you must sign in again too. On sign-in you can also see "Refresh token is invalid or expired", which means the same.

### "Authentication required"

The app sent no sign-in details. Sign in to Patchstack from your app. If the server is not listed, add it again as shown in [Setup](#setup).

### "Rate limit exceeded"

The message reads "MCP server allows 120 requests per minute." Wait a minute and ask again. All apps connected to your account share this limit.

### Only some of my sites show up

Ask the app to list all your sites. It may have stopped after the first page.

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

### "invalid_redirect_uri" when signing in

Patchstack does not support this app yet. Contact Patchstack support at [support@patchstack.com](mailto:support@patchstack.com) and say which app you use.

### The server does not show up or fails to start

In Claude Code, run `claude mcp list` and check that the address is `https://api.patchstack.com/mcp` and the transport is `http`. Remove it with `claude mcp remove patchstack` and add it again.
