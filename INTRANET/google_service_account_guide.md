# Google Service Account Guide

When integrating a web application with Google Sheets or other Google Workspace APIs, a **Service Account** acts as an invisible "bot user." This service account needs permission to view or edit the files you want it to interact with.

## Finding Your Service Account Email

Your service account details are stored locally in your `credentials.json` file.

Looking at your `backend/credentials.json` file, you can find the service account email under the `client_email` key:

```json
"client_email": "cu-intranet-backend@cu-intranet-499002.iam.gserviceaccount.com"
```

**Your exact service account email is:**
`cu-intranet-backend@cu-intranet-499002.iam.gserviceaccount.com`

## How to Grant Access to Your Google Sheet

For the backend to write data (like adding Proposed Events) to your Google Sheet, this service account must be given **Editor** permissions to that specific spreadsheet. 

Follow these steps to grant access:

1. **Open your Google Sheet** in your browser. (e.g., the Proposed Events sheet).
2. **Click the "Share" button** in the top-right corner of the screen.
3. **Copy your service account email:**
   `cu-intranet-backend@cu-intranet-499002.iam.gserviceaccount.com`
4. **Paste the email** into the "Add people and groups" input field in the Share dialog.
5. **Set the role to "Editor".** This is required for the backend to append new rows.
6. **Uncheck "Notify people".** (Service accounts don't have real inboxes to receive emails).
7. **Click "Share" (or "Save").**

## Why is this necessary?

Even if your Google Sheet is set to "Anyone with the link can view/edit", programmatic access via the Google Sheets API requires the authenticated user (your service account) to have explicit permissions on the file to prevent unauthorized automated spam or data scraping. By sharing the document directly with the bot's email, Google verifies it is permitted to modify the spreadsheet.
