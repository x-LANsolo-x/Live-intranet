# WhatsApp Group Integration Analysis

## Overview of the Source File (`WhatsappGroup.jsx`)
The provided React component is a role-based WhatsApp group joining portal. Its main capabilities are:
1. **Role Detection**: It checks `localStorage` for the logged-in user's role.
2. **Conditional Group Selection**: 
   - If the user is a **Student Secretary**, it assigns them the "Entities Secretary AY 2025-26" group.
   - For others (e.g., Faculty), it assigns the "Entities Faculty Advisor" group.
3. **UI Presentation**: It presents a sleek, modern UI with a WhatsApp icon, a QR code for joining, and a visual "scanner" overlay effect. It also includes floating background animation bubbles.
4. **Interaction**: It has buttons to start a scanner (currently just triggering a visual animation state) and to open WhatsApp directly.

## Implementation Plan for INTRANET (Vanilla HTML/JS/CSS + Google Sheets)

Since the target `INTRANET` project is built with Vanilla HTML/JS/CSS and uses Google Sheets instead of a traditional database, the feature will be adapted as follows:

### 1. Frontend Requirements (HTML/CSS/JS)
- **New HTML File**: Create `whatsapp-group.html` (or integrate it as a section/modal in the existing `secretary-dashboard.html` and `faculty-dashboard.html`).
- **Styling**: Translate the `WhatsappGroup.module.css` into standard CSS in `style.css` or a dedicated `whatsapp.css`. This includes:
  - The dark glassmorphic card design.
  - The QR code container with the animated scanner line and corner markers.
  - The floating bubble background animations.
- **JavaScript Logic**: 
  - Read `localStorage.getItem('user')` or similar session data to determine if the user is a Secretary or Faculty.
  - Dynamically render the DOM elements based on the role (replacing the React state mapping logic).
  - Attach event listeners to the "Open WhatsApp" button.

### 2. Google Sheets Integration (Data Layer)
To adhere to the "all data in sheets" rule, the group details should not be hardcoded in the frontend. 
- **New Sheet Tab Required**: We will need a new tab in the master Google Sheet (e.g., `WhatsApp_Groups`).
- **Required Columns**:
  - `Role` (e.g., "Student Secretary", "Faculty Advisory")
  - `GroupName` (e.g., "Entities Secretary AY 2025-26")
  - `InviteLink` (e.g., "https://chat.whatsapp.com/...") - This will make the "Open WhatsApp" button actually functional.
  - `QRCodeImageURL` (A link to an image hosted on Google Drive, Imgur, or the INTRANET assets folder).
- **Backend Fetching**: The frontend will call a Google Apps Script endpoint to fetch this sheet data on load, match the current user's role to the correct row, and inject the `QRCodeImageURL` and `InviteLink` into the DOM.

### 3. Scanner Functionality & User Flow
- **Mobile Flow**: If the user opens the dashboard on mobile, clicking the "Open WhatsApp" button will launch the WhatsApp app directly using the `InviteLink`.
- **Desktop Flow**: If the user is on a desktop, they can use their phone's WhatsApp camera to scan the QR code displayed on the screen. The CSS-animated scanner overlay from the React component will be ported over to look high-tech.

### Summary of Required Additions to INTRANET:
1. **Frontend Assets**: `whatsapp-group.html`, new CSS definitions, and vanilla JS for DOM manipulation.
2. **Database (Sheets)**: A new `WhatsApp_Groups` tab in your Google Sheet.
3. **Backend Logic (Apps Script)**: A function to fetch the WhatsApp group data and return it as JSON to the frontend.
