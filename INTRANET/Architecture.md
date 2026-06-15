# Co-Curricular Clubs Ecosystem - Architecture Documentation

## Overview
This document outlines the architectural strategy for the CU Intranet Co-Curricular Clubs platform. A key constraint and design decision for this project is the **absence of a traditional database** (SQL/NoSQL). Instead, all data fetching, storing, and editing is handled exclusively through **Google Sheets**.

## System Bifurcation
The project is strictly bifurcated into two primary environments:

### 1. Frontend (`/frontend`)
The presentation layer, built with HTML, CSS (Vanilla), and JavaScript.
- **Portals:** Dedicated views/dashboards for Students, Secretaries, Faculty Advisors, and the Super Admin.
- **Data Flow:** Instead of making direct requests to Google APIs (which would expose sensitive credentials), the frontend uses `fetch()` to communicate securely with the custom Node.js Backend.

### 2. Backend (`/backend`)
A lightweight, secure middleware server built with **Node.js** and **Express**.
- **Role:** Acts as the secure proxy between the frontend portals and the Google Sheets API.
- **Authentication:** Utilizes a Google Service Account (`credentials.json`) to authenticate backend requests to the Google Sheets API.
- **API Endpoints (RESTful):**
  - `GET /api/clubs` -> Reads the "Clubs" sheet.
  - `POST /api/membership` -> Appends a new row to the "Memberships" sheet.
  - `PUT /api/approve-event` -> Updates a specific cell in the "Events" sheet from "Pending" to "Approved".

## Google Sheets "Database" Structure
To simulate a relational database, the master Google Spreadsheet will be divided into specific worksheets (tabs), such as:
1. **Users_Sheet:** Stores all UID, Name, Email, and Role assignments.
2. **Entities_Sheet:** Stores club details, domains, and current secretaries.
3. **Events_Sheet:** Stores proposed and approved activities, budget, and reports.
4. **Memberships_Sheet:** Stores mapping between UIDs and Entities.

## Authentication & Role-Based Access Control (RBAC)
The unified Login/Signup section serves as the universal gateway to the ecosystem. Routing and access are determined dynamically based on the verified Google Sheets data:
- **General Students:** Have the ability to **Sign Up** (create an account) or **Login**. Upon login, they are routed to the `Student Dashboard`.
- **Secretaries & Faculty Advisors:** Cannot sign up directly. Their accounts are pre-provisioned in the "Users_Sheet" via the **Super Admin Portal**. They simply **Login**, and the backend detects their assigned role to route them directly to the `Secretary Dashboard` or `Faculty Dashboard`.
- **Super Admin:** Uses the same login point but is routed to the administrative dashboard.

## Security & Concurrency
- **Environment Variables:** The `SPREADSHEET_ID` and Service Account credentials are kept strictly in a `.env` file on the backend and are never exposed to the frontend.
- **Data Integrity:** The backend validates incoming data before appending rows to prevent corrupted data formatting in the sheets.

This architecture ensures high portability, zero database hosting costs, and allows Super Admins to manually intervene and view data directly via the Google Sheets UI if necessary.
