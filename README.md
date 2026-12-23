# BloodLink – College Blood Donor Network

> **Connecting Donors. Saving Lives.**

BloodLink is a modern, responsive healthcare-inspired web application built with **React.js**, **HTML5**, **CSS3**, and **JavaScript (ES6+)** to connect voluntary college blood donors with students, faculty, and urgent medical requests.

---

## Key Features

- **Pan-India State & District Location System**:
  - Dependent **State / Union Territory** and **District** dropdowns covering all **28 Indian States and 8 Union Territories** (`src/data/indiaLocations.js`), plus `Area / Location` for full `Area, District, State` addressing.
  - Backward-compatible normalization for legacy `city` records in `localStorage`.
- **Donor Registration & Privacy Protection**:
  - Validated registration form with duplicate College ID / email prevention and explicit consent checkbox.
  - Private Student IDs, emails, and phone numbers are never exposed publicly on donor cards; contact details are only revealed to authorised requesters after consent.
  - Includes a clear medical eligibility notice stating that final eligibility must be confirmed by qualified medical professionals.
- **Find Blood Donors**:
  - Search and filter by **Blood Group**, **State**, **District**, **Availability**, and **Donor Name / Area**, with sorting and one-click filter reset.
- **Emergency Blood Request & Tracker**:
  - Submit urgent blood requests with **Hospital State & District**, generate a unique Tracking ID (`REQ-2026-XXX`), alert matching consented donors, and track status (`Pending`, `In Progress`, `Fulfilled`).
- **Role-Based Dashboards (Demo)**:
  - **Donor Dashboard**: Toggle or deactivate availability, edit profile & location, view milestone recognition, connection requests, and matching blood requests.
  - **Admin Dashboard**: Sidebar console with blood-group distribution chart, monthly activity chart, donor verification, State/District filtering, emergency request moderation, and reported-entry review.
- **Blood Group Directory & Donation Camps**:
  - Interactive directory for all 8 blood groups (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`) and campus blood donation camp listings with registration.
- **Notification Centre**:
  - Live in-app alerts for emergency requests, camp registrations, and status updates.

---

## Tech Stack

- **Frontend**: React 19, React Router DOM 7, Lucide React
- **Styling**: Modular CSS3 (`global.css`, `layout.css`, `components.css`, `pages.css`)
- **Build Tool**: Vite 6
- **Prototype Persistence**: Browser `localStorage` with demonstration data

---

## Project Structure

```text
src/
├── components/
│   ├── AdminSidebar.jsx
│   ├── Charts.jsx
│   ├── DashboardCards.jsx
│   ├── DonorCard.jsx
│   ├── EmergencyRequestForm.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── Navbar.jsx
│   ├── NotificationCentre.jsx
│   ├── RegistrationForm.jsx
│   ├── SearchFilters.jsx
│   └── StateDistrictFields.jsx
├── context/
│   └── BloodLinkContext.jsx
├── data/
│   ├── demoData.js
│   └── indiaLocations.js
├── pages/
│   ├── AboutPage.jsx
│   ├── AdminDashboardPage.jsx
│   ├── BloodDirectoryPage.jsx
│   ├── CampsPage.jsx
│   ├── ContactPage.jsx
│   ├── DonorDashboardPage.jsx
│   ├── EmergencyRequestPage.jsx
│   ├── FindDonorsPage.jsx
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   └── RegisterDonorPage.jsx
├── styles/
│   ├── components.css
│   ├── global.css
│   ├── layout.css
│   └── pages.css
├── App.jsx
└── main.jsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Disclaimer

This prototype uses clearly labelled demonstration data stored in `localStorage`. In a production deployment, authentication, sensitive personal data, and medical workflows must be backed by a secure server and database. BloodLink does not determine medical eligibility to donate blood; final screening is always performed by qualified medical professionals at licensed blood banks.
