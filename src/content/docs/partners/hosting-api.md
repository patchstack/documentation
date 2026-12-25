---
title: "Hosting API"

excerpt: ""
hidden: true
metadata: 
  image: []
  robots: "index"
createdAt: "Thu Jun 01 2023 12:04:17 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Mon Jul 31 2023 12:13:26 GMT+0000 (Coordinated Universal Time)"
---
# Hosting API Documentation

:::caution[Legacy API — use the App API instead]
The Hosting API (`api.patchstack.com/hosting/`, `HostToken` authentication) is a legacy integration and is no longer the recommended way to integrate with Patchstack. New integrations should use the [Patchstack App API](/api-solutions/app-api/patchstack-app-api/) (`api.patchstack.com/monitor/`, `UserToken` authentication), which is actively maintained and documented. This page is kept for reference for existing Hosting API integrations only.
:::

## Introduction

The information below describes the API URL’s, payloads and authentication necessary to communicate with our API. A special authentication key will have to be supplied in each request (that will be created specifically for the hosting provider) against an endpoint.

All actions (such as adding sites, users, etc.) will be logged and flagged under the name of the hosting provider so only they can access and alter the data that they created.

Each request will respond with JSON containing certain information about the action that was executed.

## Authorization

A HTTP header “HostToken” will have to be supplied in each request against our API. This API key is given upon request.

## Endpoints

HTTP endpoint prefix: api.patchstack.com/hosting/

### User

#### POST /user/add

Add a new user.

**Request Data**  
name → required|string  
company → optional|string  
email → required|email  
password → required|string|min:6  
password_confirmation → required|string → must match password input field  
phone → optional|string  
marketing_consent → optional|boolean → true if the user agreed to receive Patchstack marketing emails  
marketing_consent_at → required if marketing_consent is true|date → when the user agreed, for example `2026-10-20T09:00:00Z`; not in the future and not before 2018-05-25  
marketing_consent_source → required if marketing_consent is true|string → where you asked, for example `signup form`; keep it under 200 characters  
newsletter → deprecated → ignored, use marketing_consent instead

Only send `marketing_consent: true` when the user agreed to marketing emails from Patchstack specifically. Consent to your own marketing doesn't count. If you leave it out or send `false`, the user gets no marketing emails from Patchstack.

**Response Data**  
**HTTP 401, 403, 404, 422**  
error → Message indicating that bad or missing data was supplied or that the user cannot be added.  
**HTTP 200**  
id → UserID of the user.

#### POST /user/search

Find a user by email address.

**Request Data**  
email → required|email

**Response Data**  
**HTTP 401, 403, 422**  
error → Message indicating that bad or missing data was supplied.  
**HTTP 404**  
error → Message indicating that the user could not be found.  
**HTTP 200**  
JSON response example can be found below.

```json
{
   "id": 1,
   "name": "Dave",
   "email": "support@patchstack.com",
   "created_at": "2017-10-19T00:00:00.000000Z",
   "blocked_attacks": 367,
   "expires_at": "2025-01-01 11:11:11",
   "class": "premium", // Can be free or premium,
   "renew_freq": "monthly", // Can be monthly or annually
   "trial_used": false // true if the account has already had a free trial
}
```

trial_used → true when this Patchstack account has had a free trial of any paid plan before. A returning account gets a 3-day trial instead of 30 days. It is tied to the account (its email), not to a domain: an account with 20 sites gets one trial, and a new email starts with `false`. Trial history starts on 25 November 2026. Accounts that were paying Patchstack for a plan that day were counted as having had a trial and show `true`. Setting an account to premium through this API does not count as a trial, so an account that only ever had premium from you shows `false`. Accounts that left a paid plan before that day show `false`.

#### POST /user/{userid}/edit

Modify an existing user.

**Request Data**  
name → optional|string  
company → optional|string  
email → optional|email  
phone → optional|string  
marketing_consent → optional|boolean → only `false` is accepted; it records that the user withdrew consent and stops Patchstack marketing emails  
newsletter → deprecated|boolean → `false` withdraws consent like marketing_consent; `true` is ignored

Consent can only be given when the user is added. Sending `marketing_consent: true` here returns HTTP 422.

**Response Data**  
**HTTP 401, 403, 404, 422**  
error → Message indicating that bad or missing data was supplied or that the user cannot be added.  
**HTTP 200**  
success → Message indicating that it updated the user.

#### POST /user{userid}/delete

Delete an existing user.

**Request Data**  
None

**Response Data**  
**HTTP 401, 403, 404**  
error → Message indicating that bad or missing data was supplied, the user cannot be deleted or the user was not found.  
**HTTP 200**  
 success → Message indicating that the user was deleted.

#### POST /user/{userid}/sso

Returns a URL that can be used by the user to login into the portal. Each user can only have 1 non-expired and unused token which will be valid for 24 hours.

 **Request Data**  
 None

 **Response Data**  
 **HTTP 403, 404**  
 error → Message indicating that the user cannot be accessed or the user was not found.  
 **HTTP 200**  
 url → The URL that can be used to login as the user.  
 expires_at → The timestamp in UTC time in the format Y-m-d H:i:s when the token is no longer valid.

#### GET /user/{userid}/view

 Get information about a user.

**Request Data**  
None

**Response Data**  
**HTTP 401, 404, 404**  
**HTTP 200**  
JSON response example can be found below.

```json
{
    "user": {
        "id": 1,
        "name": "Dave",
        "email": "support@patchstack.com",
        "created_at": "2017-10-19T00:00:00.000000Z",
        "blocked_attacks": 367,
        "expires_at": "2025-01-01 11:11:11",
        "class": "premium", // Can be free or premium,
        "renew_freq": "monthly", // Can be monthly or annually,
        "addon_mr": "false", // Malware removal guarantee addon
        "addon_wl": "false", // Whitelabel reporting addon
        "trial_used": false // true if the account has already had a free trial, see POST /user/search
    },
    "sites": [
        {
            "id": 315,
            "url": "http://wptest.com/singlesite/"
        },
        {
            "id": 16106,
            "url": "http://test1.com"
        }
    ]
}
```

### Site

#### POST /site/add

Add a new site to a specific user.

**Request Data**  
url → required|url → In the form of <https://www.domain.com>  
userid → required|integer → The userid of the user to which the URL should be bound to.  
strict → optional|boolean → true|false → Whether or not we should check if the site has already been added globally to Patchstack.

**Response Data**  
**HTTP 403, 404, 422**  
error → Message indicating that bad or missing data was supplied or that the site could not be added.  
**HTTP 200**  
success → Message indicating that the site was added.  
siteid → The ID of the site.  
api → array containing _id_ and _secret_ for plugin/firewall API authentication

#### POST /site/{siteid}/edit

Modify an existing site.

**Request Data**  
url → required|url → In the form of <https://www.domain.com/>

**Response Data**  
**HTTP 401, 403, 404, 422**  
error → Message indicating that bad or missing data was supplied, the site cannot be modified or the site could not be found.  
**HTTP 200**  
success → Message indicating that the site has been updated.

#### POST /site/{siteid}/delete

Delete an existing site.

**Request Data**  
None

**Response Data**  
**HTTP 401, 403, 404**  
error → Message indicating that bad or missing data was supplied, the site cannot be deleted or the site could not be found.  
**HTTP 200**  
success → Message indicating that the site has been deleted.

#### GET /site/{siteid}/download

Download the plugin file that belongs to the site.

**Request Data**  
None

**Response Data**  
**HTTP 401, 403, 404, 422**  
error → Message indicating that bad or missing data was supplied, the plugin could not be downloaded or the site could not be found.  
**HTTP 200**  
Prompts the download of the plugin .zip file that needs to be installed on the site.  
This .zip file contains hardcoded API keys for that specific site, the same .zip file cannot be installed on other sites. However, once this specific plugin .zip file has been installed on a site, the Patchstack plugin can be updated as usual through WordPress.

#### GET /site/{siteid}/view

Get information about a site such as the number of attacks blocked in the past day and week.

**Request Data**

None

**Response Data**  
**HTTP 401, 404, 404**  
**HTTP 200**  
JSON response example can be found below.

```json
{
    "id": 315,
    "url": "https://my-site.com",
    "created_at": "2019-01-01",
    "user": {
        "id": 1,
        "name": "Dave",
        "email": "dave.jong@patchstack.com",
        "created_at": "2017-10-19T00:00:00.000000Z",
        "site_count": 25,
        "blocked_attacks": 8482
    },
    "attacks": [
        {
            "num": 1,
            "dateday": "2023-06-30"
        },
        {
            "num": 0,
            "dateday": "2023-07-01"
        },
        {
            "num": 0,
            "dateday": "2023-07-02"
        },
        {
            "num": 0,
            "dateday": "2023-07-03"
        },
        {
            "num": 30,
            "dateday": "2023-07-04"
        },
        {
            "num": 0,
            "dateday": "2023-07-05"
        },
        {
            "num": 0,
            "dateday": "2023-07-06"
        },
        {
            "num": 0,
            "dateday": "2023-07-07"
        },
        {
            "num": 0,
            "dateday": "2023-07-08"
        },
        {
            "num": 0,
            "dateday": "2023-07-09"
        },
        {
            "num": 5,
            "dateday": "2023-07-10"
        },
        {
            "num": 0,
            "dateday": "2023-07-11"
        },
        {
            "num": 0,
            "dateday": "2023-07-12"
        },
        {
            "num": 0,
            "dateday": "2023-07-13"
        },
        {
            "num": 0,
            "dateday": "2023-07-14"
        },
        {
            "num": 0,
            "dateday": "2023-07-15"
        },
        {
            "num": 0,
            "dateday": "2023-07-16"
        },
        {
            "num": 0,
            "dateday": "2023-07-17"
        },
        {
            "num": 0,
            "dateday": "2023-07-18"
        },
        {
            "num": 0,
            "dateday": "2023-07-19"
        },
        {
            "num": 0,
            "dateday": "2023-07-20"
        },
        {
            "num": 0,
            "dateday": "2023-07-21"
        },
        {
            "num": 0,
            "dateday": "2023-07-22"
        },
        {
            "num": 0,
            "dateday": "2023-07-23"
        },
        {
            "num": 0,
            "dateday": "2023-07-24"
        },
        {
            "num": 0,
            "dateday": "2023-07-25"
        },
        {
            "num": 0,
            "dateday": "2023-07-26"
        },
        {
            "num": 0,
            "dateday": "2023-07-27"
        },
        {
            "num": 0,
            "dateday": "2023-07-28"
        },
        {
            "num": 0,
            "dateday": "2023-07-29"
        },
        {
            "num": 555,
            "dateday": "2023-07-30"
        },
        {
            "num": 0,
            "dateday": "2023-07-31"
        }
    ],
    "api": {
        "id": 315,
        "secret": "D4ajwfPddOQ6VAhhPYCOR5sggkpe9byNsSCobxxP"
    },
    "software": [
        {
            "name": "PHP",
            "type": "php",
            "version": "7.4.3",
            "version_new": null,
            "slug": null,
            "is_active": true,
            "is_outdated": false,
            "is_vulnerable": false
        },
        {
            "name": "Akismet Anti-Spam",
            "type": "plugin",
            "version": "5.0",
            "version_new": "5.0.1",
            "slug": "akismet",
            "is_active": false,
            "is_outdated": true,
            "is_vulnerable": false
        },
        {
            "name": "Hello Dolly",
            "type": "plugin",
            "version": "1.7.2",
            "version_new": null,
            "slug": "hello.php",
            "is_active": false,
            "is_outdated": false,
            "is_vulnerable": false
        },
        {
            "name": "Patchstack Security",
            "type": "plugin",
            "version": "2.1.22",
            "version_new": null,
            "slug": "patchstack",
            "is_active": true,
            "is_outdated": false,
            "is_vulnerable": false
        },
        {
            "name": "Twenty Twenty",
            "type": "theme",
            "version": "2.0",
            "version_new": null,
            "slug": "twentytwenty",
            "is_active": true,
            "is_outdated": false,
            "is_vulnerable": false
        },
        {
            "name": "Twenty Twenty-One",
            "type": "theme",
            "version": "1.6",
            "version_new": null,
            "slug": "twentytwentyone",
            "is_active": true,
            "is_outdated": false,
            "is_vulnerable": false
        },
        {
            "name": "Twenty Twenty-Two",
            "type": "theme",
            "version": "1.2",
            "version_new": null,
            "slug": "twentytwentytwo",
            "is_active": true,
            "is_outdated": false,
            "is_vulnerable": false
        },
        {
            "name": "WordPress",
            "type": "wordpress",
            "version": "6.0.2",
            "version_new": "6.0.3",
            "slug": null,
            "is_active": true,
            "is_outdated": true,
            "is_vulnerable": true
        }
    ],
    "has_vuln_plugin": 1,
    "software_outdated": 2,
    "software_vulnerable": 1
}
```

#### POST /site/search

Find your sites by URL, by user, or both. Only sites that were created with your HostToken are returned.

**Request Data**  
url → required without userid|string → The site URL or its host name, for example <https://www.domain.com> or domain.com. The match is on the exact host name. The scheme and path are ignored, and www.domain.com and domain.com match each other. Part of a host name (for example "domain") does not match.  
userid → required without url|integer → Return the sites of this user.  
after_id → optional|integer → Return sites with an ID above this value. Sending it turns paging on.  
per_page → optional|integer → Sites per page, 1 to 1000. Default 100. Sending it turns paging on.

When both url and userid are sent, sites that match either one are returned.

**Response Data**  
**HTTP 401**  
error → The HostToken header is missing or not valid.  
**HTTP 422**  
errors → Neither url nor userid was sent, or a paging value is out of range.  
**HTTP 200, without after_id and per_page**  
A list of sites, ordered by site ID. A site that has no API credentials is returned as null.

```json
[
    {
        "siteid": 315,
        "url": "https://www.domain.com",
        "userid": 42,
        "api": {
            "id": 901,
            "secret": "c2VjcmV0",
            "formatted": "c2VjcmV0-901"
        }
    }
]
```

**HTTP 200, with after_id or per_page**  
sites → One page of sites, ordered by site ID. Sites without API credentials are left out.  
next_after_id → Send this value as after_id to get the next page. It is null on the last page.

```json
{
    "sites": [
        {
            "siteid": 315,
            "url": "https://www.domain.com",
            "userid": 42,
            "api": {
                "id": 901,
                "secret": "c2VjcmV0",
                "formatted": "c2VjcmV0-901"
            }
        }
    ],
    "next_after_id": 315
}
```

To read every site of a user, start with after_id 0 and repeat the call with the returned next_after_id until it is null.
