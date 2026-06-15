# Co-Curricular Clubs Management System - Project Requirements

## Overview

The **Co-Curricular Clubs Management System** is a unified digital platform designed to manage student cocurricular clubs, activities, and participation. It is integrated with the university's SSO (CUIMS).

The system caters to three primary roles:

1. **Student** (Includes General Members, Core Team, and Secretary)
2. **Faculty** (Club Advisors, Competition Coordinators)
3. **Admin** (OAA - Office of Academic Affairs)

---

## 1. Student Portal (Student Development)

### 1.1 Membership Module

- Students can apply for club membership via the portal.
- **Form Fields Requirement:**
  - Name, UID, Program Code, Cluster/Institute/Department, Email, Phone number (Fetched automatically from backend data 1-6).
  - Entity Type: Dropdown (Co-Curricular Club).
  - Entity Domain: Dropdown (Technical Clubs / Business and Career Clubs / Communication and Media / Design Thinking and Innovation / Health Wellness / Social Impact / Law and Ethics / Arts and Creativity).
  - Entity Name: Dropdown (All Clubs Name fetched based on domain category).
- **Post-Submission:** Displays a message instructing the student to contact the Faculty Advisor or Club Secretary for the membership card.
- **E-Card:** Students receive their membership e-card on their Outlook mail once their role is approved.

### 1.2 Student Secretary Portal

The Secretary has access to a dedicated portal for managing the club.

- **Secretary Profile Section**
- **Student Membership Section:** Approve and assign roles to members.
- **Core Team Task Section:** Assign and monitor tasks for core team members.
- **Manage Activities (Calendar Module):**
  - **Proposed Event:** Must be initiated minimum 5 days before the event. The secretary fills event details, maps with the budget, downloads the PDF format, and submits it for the approval flow.
  - **Post Event:** Submits reports and uploads proofs after activity completion.

### 1.3 GP Course Enrollment

- If a student member enrolls in the GP course, they can track and monitor their progress based on points.
- **Progress Logic:** Event Attendance: 1 hr = 1 point.
- Once 100 points are completed, the student is eligible to submit reports to the cocurricular coordinator and receive **1 credit point**.

### 1.4 Outside Participation

- Submit requests for Funding, Resources, or ADL-IDL.
- Track progress and approval status.

---

## 2. Faculty Portal (Entity-wise Club Advisor)

### 2.1 Student Council Module

- Fetch data as per entities mapped to the faculty portal.
- **Fetch List of Members Table:** `Sr No | Name | UID | Cluster | Department | Phone no | Membership Id | Role`
- **Membership ID Format:** `UID_CLUBNAME_YEAR`
- **Roles:** Secretary / Joint Secretary / Core Team (Max limit: 20 members) / Members.
- **Action:** Faculty can assign roles. After assigning, the student receives the membership card via Outlook email.
- **Export:** Download Excel Button.

### 2.2 GP Cocurricular Course Enroll Management

- Fetch list of members enrolled in the GP cocurricular course.
- **Table:** `Sr No | Name | UID | Cluster | Department | Phone no | Membership Id | Role | Progress`

### 2.3 Outside Participation & Competition Management

- **Prior Approval for Participation:**
  - Faculty fills the form (Basic Details, Department Name, Mentor Name, Competition Name, Level, Organiser, Project Name, Description, Deadline) and Team Details (Leader, UID, Membership ID).
  - Downloads the PDF after submission.
- **Reimbursement for Participation:** Faculty fills reimbursement forms for approved outside participations.

---

## 3. Admin Portal (OAA Dashboard)

### 3.1 Manage Entities

- **Entity Request:** Fetch the list of club requests and assign rights.
- **Filters:** All entities [Count] | Approved [Count] | Rejected [Count] | Hold [Count].
- **Table Fields (All Entities):** `S.No | Request No | Entity Name | Objective | USP | Secretary Name | UID | Email | Phone Number | Faculty Advisor | Phone no | EID | Department | Action | Status`
- **Table Fields (Approved):** `Date of Establishment | Entity Name | Secretary Name | UID | Email | Phone Number | Faculty Advisor | Phone no | EID | Department`
- **Actions:** Approve / Reject / Hold.
- **Export:** CSV Download.

### 3.2 Proposed Calendar & Activity Approvals

- Review and approve proposed activities and post-activity reports.
- **Proposed Calendar Filters:** All entities [Count] | Approved [Count] | Rejected [Count].
- **Table Fields (Proposed):** `S.No | Event Name | Activity Type | Budget | Entity | Department | Secretary | Faculty Advisory | SDG | Budget Required | Actions | Status`
- **Table Fields (Approved Calendar):** Extensive event details including UGC Aligned Primary Graduate Attribute, Tech/Other Skills, NSQF, ACTED Element, Event Start/End Date, Coordinator, Expected Participation, Left Balance from Department, Form Received/Collected Info, E-Code/A-Code, Comments, Status, Remarks.
- **Actions:** Approve / Reject / Pending.
- **Export:** CSV Download.

### 3.3 Student Council Oversight

- **Filters:** Entity Type [Clubs], Entity List, Position wise filter, Enroll on GP course.
- **Table Fields:** `S.NO | Member Name | Member UID | Member Email | Mobile | Department Name | Membership Code | Entity Name | Position of student | GP courses students`
- **Export:** Download Excel Button.

### 3.4 Overall Dashboard & Analytics

- Total number of Proposed and Approved activities.
- Post reports status.
- Outside Participation Records.
- Budget Utilization.
- Student Record Participation / GP Course Enrollment.
- Total Membership / Total number of entities.
- Month-wise event calendar.

---

## 4. UI / UX Design & Wireframes (Stitch Integration)

The application wireframes have been fully mapped and designed within the Google Stitch ecosystem (`Project ID: 902563539106875914`), adhering to a GenZ trend aesthetic ("Co-Curricular AI-Enabled | Skill-Driven | Nation-Ready").

**Key Available Screens in Stitch:**

- **Home & Navigation:**
  - `CU Clubs Directory Home Page`
  - `CU Ecosystem Dark Home`
  - `CU Clubs & Communities Home Page`
- **Student/Secretary Profiles:**
  - `CUIMS Student Profile Extension`
  - `CUIMS Member Details - Secretary View`
- **Task & Activity Management:**
  - `CUIMS Task Management - Secretary View`
  - `CUIMS Task Management - Core Members Detail`
  - `CUIMS Activity Approval - Secretary Portal`
- **Admin Dashboards:**
  - `CUIMS Co-Curricular Overview - Admin Dashboard`
  - `Club & Community Management - Admin View`
  - `Task & Performance Monitoring - Admin View`
  - `Member & Role Oversight - Admin View`
  - `Activity Approvals - Admin View`
  - `System Rules & Controls - Admin View`
  - `Analytics & Reports - Admin View`
  - `Budget & Fund Monitoring - Admin View`
  - `Certification & Document Control - Admin Red Theme`
