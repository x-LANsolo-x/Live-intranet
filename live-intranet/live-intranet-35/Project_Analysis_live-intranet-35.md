# Project Analysis: Live-Intranet (live-intranet-35)

This document provides a comprehensive overview of the `live-intranet-35` project. It covers the technical stack, the role-based architecture, detailed features per role, and the project structure. This guide is designed to serve as a blueprint if you need to rebuild the project from scratch.

---

## 1. Technical Stack

The project is a modern Single Page Application (SPA) built on the React ecosystem using Vite for fast bundling and development. 

### Core Dependencies
- **Framework**: React 19 (`react`, `react-dom`) bootstrapped with Vite (`vite`, `@vitejs/plugin-react`).
- **Routing**: React Router v7 (`react-router-dom`) for handling multi-page and role-protected routing.
- **State Management**: Redux Toolkit (`@reduxjs/toolkit`, `react-redux`) for managing global state.
- **Backend/BaaS**: Supabase (`@supabase/supabase-js`) is configured as the backend-as-a-service for authentication, database interaction, and storage.
- **Network Requests**: Axios (`axios`).

### UI & Styling
- **Component Library**: Ant Design (`antd`).
- **Icons**: Lucide React (`lucide-react`), React Icons (`react-icons`), Font Awesome (`font-awesome`).
- **Animations**: Framer Motion (`framer-motion`).
- **Notifications**: SweetAlert2 (`sweetalert2`), React Toastify (`react-toastify`).

### Data Visualization & Tables
- **Tables**: AG Grid (`ag-grid-community`, `ag-grid-react`) and React Table (`react-table`).
- **Charts**: Recharts (`recharts`) and Chart.js (`chart.js`, `react-chartjs-2`).

### Utilities & Special Features
- **Rich Text Editors**: React Quill (`react-quill`) and Tiptap (`@tiptap/react`).
- **PDF Generation**: `jspdf`, `jspdf-autotable`, `html2pdf.js`, `html2canvas`.
- **Media & Scanning**: React Webcam (`react-webcam`), QR Scanner (`qr-scanner`), ZXing (`@zxing/library`).
- **Excel/Data Export**: XLSX (`xlsx`).

---

## 2. Role-Based Access Control (RBAC)

The application utilizes a `ProtectedRoute` component to restrict access based on user roles stored in the local storage (`user` object). There are five primary roles in the system:

1. **Admin**: Superuser with access to system configuration, approvals, pushing notifications, and global data tables.
2. **Student Secretary**: Managing specific student entities, event attendance, reimbursements, and members.
3. **Faculty Advisory**: Overseeing student activities, proposing calendars, and approving initial event requests.
4. **Co-Curricular Coordinator**: (Can also overlap with Faculty Advisory) Managing budgets, verifying proposed calendars, and coordinating at a higher institutional level.
5. **Event Data Manager**: Office executive role focused purely on managing and adding event data.

---

## 3. Detailed Features by Role

### A. General / Public Features
- **Global Dashboard / Home (`/`, `/home`)**: The primary landing page showcasing public announcements, club information, and featured events.
- **Entity Listings**: Dedicated pages for viewing Clubs (`/clubs`), Department Societies (`/department-society`), Professional Societies (`/professional-society`), and Communities (`/communities`).
- **Join/Registration Flows**: 
  - Join Now page (`/join-now`, `/join-now-detailed-page/`)
  - Payment Gateways (`/paynow`)
- **Event Microsite (`/event`)**: A dedicated public-facing microsite for browsing live events. Contains a separate Event Admin portal (`/event-admin`).

### B. Admin Features
The Admin role has the most extensive access, focusing on approvals, system management, and communication.
- **Admin Dashboard (`/admin-dashboard`)**: High-level overview, analytics, and quick actions.
- **Membership & Clusters (`/membership-and-cluster`)**: Managing all users and their clustering/grouping.
- **Event Management & Approvals**:
  - Event Approval Requests (`/event-approval-request`)
  - Event Published Requests (`/event-published-request`)
  - Published Events List (`/event-published`)
  - Proposed Calendar Review (`/proposed-calender-admin-table`)
  - Event Attendance & Joinees (`/event-attendance-list`, `/event-joinee-details-table`)
- **Communication & Push Notifications**:
  - Email Service Panel (`/email/email-service`)
  - Push Notifications (`/push-notification`)
  - Push News & Views (`/push-news-views`)
  - Feature Events & Calendar Push (`/push-feature-events`, `/push-calender`, `/notification-create-feature-news-admin`)
- **System Configuration**:
  - User Configuration (`/configuration`)
  - Entity Tables & Registered Entities (`/entityTable`, `/registered-entities`)
  - SOP Portal Management (`/sop`)

### C. Student Secretary Features
Focused on the operations of a specific club, society, or community.
- **Secretary Dashboard (`/student-secretary-dashboard`)**: Overview of the entity's health, members, and upcoming events.
- **Member Management**: Viewing and managing the registered members list (`/registered-members-list`).
- **Event Operations**:
  - Uploading Event Reports (`/upload-event-report`)
  - Marking Event Attendance (`/mark-attendance`)
- **Financial & Admin**:
  - Reimbursement Requests (`/ReimbursementRequest`)
  - WhatsApp Group Integration/Joining (`/join-whatsapp-group`)
  - SOP Portal Access (`/sop`)

### D. Faculty Advisory Features
Focused on oversight and approval of student-led activities.
- **Faculty Dashboard (`/faculty-advisory-dashboard`)**: Overview of the entities they advise.
- **Event Management**:
  - Reviewing the Proposed Calendar by Secretaries (`/proposed-calendarby-secretary`)
  - Posting Event Forms (`/post-event-form-faculty`)
  - Publishing Events (`/publishEvent`)
- **Communication & Procedures**: WhatsApp Group joining and SOP Portal access.

### E. Co-Curricular Coordinator Features
Higher-level coordination, handling budgets, and institutional calendars.
- **Coordinator Dashboard (`/Co-Curricular-Coordinator-dashboard`)**.
- **Financials**: Adding and managing budgets (`/add-budget`).
- **Calendar Verification**: Reviewing registered entities (`/registered-entities-coord`) and their proposed calendars (`/proposed-calendar-coord`).

### F. Event Data Manager (Office Executive)
- **Executive Dashboard (`/event-data-manager-dashboard`)**.
- **Data Entry**: Adding raw event data into the system (`/event-data-manager-add-event`).

---

## 4. Key Architectural Modules

If rebuilding from zero, you should structure the system into these discrete modules:

1. **Authentication & Session Management (`src/handleSession`, `src/tokenExpire`)**:
   - Supabase Auth integration.
   - LocalStorage for storing user details and roles.
   - JWT Token expiration handling and offline detection mechanisms (SweetAlert prompts).

2. **Routing & Layout (`App.jsx`, `src/components/ProtectedRoutes`)**:
   - Differentiating between the "Intranet" layouts (with Sidebar and Global Navbar) and "Microsite" layouts (Event portal).
   - Strict `ProtectedRoute` wrapper that checks `user.role_name` against allowed arrays before rendering children.

3. **Form & Data Collection (`src/components/form`)**:
   - Extensive use of forms for Entity Registration, Academic Affairs, Event Approvals, and Payments.

4. **SOP Portal (`src/pages/SOPPortal`)**:
   - A distinct sub-module featuring an Overview, Phase-by-Phase breakdown, Templates, and Document Downloading.

5. **Communication Module (`src/email`, `src/pages/PushNotiAndNews`)**:
   - Centralized system for dispatching emails, pushing calendar updates, and managing news/views directly to the home dashboard.

6. **File & Media Handling (`src/pages/FileManager`, PDF Generators)**:
   - Handling image uploads (React Image Crop, React Webcam).
   - Dynamically generating PDFs for event reports, ceremonies, and attendance sheets using `jspdf` and `html2pdf`.

## 5. Rebuilding Strategy

When rebuilding this project from scratch, follow this phased approach:

1. **Phase 1: Foundation**: Set up Vite + React + Tailwind/AntD. Configure React Router and create the basic layouts (Sidebar, Navbar, Auth Layout).
2. **Phase 2: Auth & RBAC**: Integrate Supabase. Build the Login screen and the `ProtectedRoute` component. Define the 5 primary roles and mock the `user` object in LocalStorage.
3. **Phase 3: Public Views**: Build the Global Dashboard, Club Lists, and the basic Event Microsite.
4. **Phase 4: Student & Faculty Operations**: Build the Secretary and Faculty dashboards. Implement Event Proposals, Attendance marking, and the SOP portal.
5. **Phase 5: Admin & Coordinator Controls**: Build the complex AG-Grid tables for the Admin to approve events, manage budgets, and send push notifications.
6. **Phase 6: Integrations**: Add PDF generation, QR scanning, and rich text editors.
