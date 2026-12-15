# Barangay San Isidro Hub

A responsive, frontend-only UI prototype for a fictional Barangay System. It is designed for a classroom walkthrough and uses simulated interactions instead of a backend.

## What is included

- Resident home dashboard with services, announcements, assistance, and emergency contacts.
- Service directory with fictional barangay services.
- Complete clickable clearance flow: request form → confirmation → tracking.
- Simulated request reference number and status timeline.
- Staff dashboard with a request queue, filters, selected request detail, and status-update controls.
- Responsive layout, visible focus states, readable labels, and high-contrast status indicators.

## How to open or run in VS Code

1. Open this folder in VS Code.
2. Open the integrated terminal in the project folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite, usually `http://localhost:5173`.

The project is intentionally self-contained. There is no real login, database, API, or persistent save logic.

## Suggested walkthrough

1. Start on **Resident Home**.
2. Select **Request a clearance** in the quick action panel.
3. Complete or review the fictional form and click **Submit request**.
4. Review the generated confirmation and click **Track this request**.
5. Open **Staff dashboard** from the left navigation to see the same simulated request in the queue.
6. Select a request and click a status control to demonstrate a simulated update.

## Requirements checklist

See [`requirements.md`](./requirements.md) for the complete requirement-to-screen mapping. See [`architecture.md`](./architecture.md) for the visual and technical decisions.

## Fictional data notice

All people, reference numbers, addresses, hotlines, and request records in this prototype are fictional sample data and must not be treated as real barangay records.

BY GROUP 1
JOHN DAVE CORDOTO,
ALDRIAN JOSHUA SELDA,
JAN GILEIN PERNITO,
MARK KERBY ALCONES,
PAULE JHANA ROPEROS,
