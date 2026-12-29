---
title: "Account summary"

excerpt: ""
hidden: false
createdAt: "Tue Dec 29 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Tue Dec 29 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 6.6
---
_The account summary is available for all Patchstack users._

The account summary is one CSV file with the numbers of all your sites. You can open it in Excel, Google Sheets or any other spreadsheet app.

## Downloading the account summary

1. Go to the **[Reports](https://app.patchstack.com/reports/)** page in the Patchstack App
2. Click **Export account summary** at the top of the page
3. Choose the last 7, 30 or 90 days
4. Click **Download now**

If your account has more than 25,000 sites, the button says **Email it now** and we email the file to you.

## Getting it by email

In the same panel, under **Email it to me**, choose how often you want the file:

- **Weekly:** every Monday at 08:00, covering the week before
- **Monthly:** on the 1st of every month at 08:00, covering the month before

The time is in your own time zone. The email goes to the address of your Patchstack account. Choose **Never** to stop it.

## What is in the file

Every row is one number. The columns are **Section**, **Platform**, **Metric**, **Item** and **Value**, so you can filter on the part you need. Most numbers are given for WordPress, Drupal and JavaScript separately.

| Section | What you get |
|---|---|
| Sites | Sites on the account now, protected, with open vulnerabilities and unresponsive. Sites added and removed in the period. |
| Vulnerabilities | Open, highly exploitable and mitigated now. Detected, mitigated and resolved in the period. The ten most dangerous new ones on your sites, and the ten most dangerous published in the period. |
| Threats | Requests blocked, the vulnerabilities attacked most, other threats, and the IP addresses blocked most. |
| Customer accounts | Customer accounts now, and added in the period. Only for accounts that have customers. |

You only see numbers for the sites you have access to. If you have access to some of the sites on an account, the file leaves out removed sites and customer accounts.
