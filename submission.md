# Sernite — Full-Stack Submission Pack

## Overview
Full-stack web application for **Sernite**, combining a multi-page marketing frontend (React + Vite) with a JWT/RBAC-protected Node.js, Express, and MongoDB Atlas backend.

## Scope & Progress Snapshot
- **Frontend Pages:** 30 distinct pages (Home, About, Services + 10 service pages, Portfolio, Case Studies, Projects, Team, Careers, Blog + Details, Testimonials, FAQ, Quote, Auth, User/Admin Dashboards, Manage Inquiries).
- **Backend & Collections:** Auth (JWT + RBAC), Contacts, Quote Requests, Projects/Portfolio, Blogs, Testimonials, and Careers wired to MongoDB Atlas (`sernite`).
- **Admin Dashboard (`#admin` / `adminInquiries.jsx`):**
  - Styled to align with `adminInquiries.css` (`.admin-panel`, `.admin-stats`, `.stat-card`, `.admin-tabs`, `.admin-card`).
  - **KPI Stats Cards** powered by `/api/admin/stats` (Total Users, Inquiries Total/New/Read/Archived, Quotes).
  - **5 Management Tabs:** `Inquiries` (Contacts + Quotes), `Projects`, `Blogs`, `Testimonials`, and `Careers`.
  - **Controls & Safety:** Status filters (`all` / `new` / `read` / `archived`), email/name/message search, comma-separated `techStack` & `tags` array parsing, publish/feature/approve toggles, `Refresh`, `401`/`403` auth error banner, and delete confirmation prompts.

## Folder Structure
```text
sernite/
├── sernite_website/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js
│   │   ├── components/
│   │   │   ├── adminInquiries.jsx
│   │   │   └── adminInquiries.css
│   │   └── pages/
│   ├── server/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── package.json
│   └── package.json
├── .gitignore
└── submission.md