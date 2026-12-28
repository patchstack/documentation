---
title: "Scheduling security reports"

excerpt: ""
hidden: false
metadata: 
  image: []
  robots: "index"
createdAt: "Tue Mar 07 2023 11:15:15 GMT+0000 (Coordinated Universal Time)"
updatedAt: "Mon Dec 28 2026 00:00:00 GMT+0000 (Coordinated Universal Time)"
sidebar:
  order: 6.2
---
_Reports scheduling is a feature for the Professional and Enterprise plan users._

To view the scheduled security reports or schedule new reports, navigate to  
**Reports** > **Scheduled reports** in Patchstack App, or click here: [https://app.patchstack.com/reports/scheduled](https://app.patchstack.com/reports/scheduled)

If you have clients to whom you want to send PDF security reports regularly, scheduling the reports can be highly beneficial for you. The reports will be generated automatically and can be accessed from the Patchstack App at any time.  
Reports will be available for downloading on the Reports page.

## Creating a report schedule

1. Go to the **Reports** page in Patchstack App
2. Click on the **+ Create Schedule** button at the top of the screen
3. You will see a popup as such: ![](@images/patchstack-scheduling-reports.png)
4. Pick your site URL from the left dropdown menu. You can then choose to schedule the reports two ways:
    * Monthly, on the 1st
    * Weekly, on Mondays
5. If you are on an **Enterprise plan**, you can also customize some report settings and upload your customer's logo, which will be shown on the reports.
6. Having finished with customizing, click **Create**.

New schedules are **active by default** (they start generating on the next weekly or monthly run). You can pause or edit a schedule later from the **Scheduled reports** tab.

Note that reports are generated at specific times:
- Weekly reports are generated every Monday, 02:00 UTC time
- Monthly reports are generated every month on 1st, 03:00 UTC time

## Editing a report schedule

To edit a schedule, head to the **Scheduled reports** tab on the **Reports** page.

![](@images/patchstack-scheduled-reports.png)

You can then see all the sites that have any reports scheduled.  
Click on the gear icon on the row of the domain. 

You will see a popup as such (note that the screenshot contains some settings for an Enterprise plan user):

![](@images/patchstack-edit-report-schedule.png)

If you are an **Enterprise plan user**, you can toggle the switches in order to customize the data shown on the PDF reports. Also, it is possible to upload the customer logo, so it will be shown on the reports.

After making the changes, click on **Save** button at the top right corner.

## Activity exports

The **Scheduled reports** tab also lists the exports of a site's activity, with the type **Activity**. You can pause, edit or delete them there. To add one, open the site's **Activity** page and click **Export**. See [Exporting activity](/patchstack-app/site-dashboard/activity/#exporting-activity).
