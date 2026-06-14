Frontend (React)
frontend/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── ui/
│   │   └── layout/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Register/
│   │   ├── Dashboard/
│   │   └── RoastResult/
│   │
│   ├── services/
│   │
│   ├── hooks/
│   │
│   ├── context/
│   │
│   ├── utils/
│   │
│   ├── routes/
│   │
│   ├── constants/
│   │
│   ├── App.jsx
│   └── main.jsx
│
└── package.json

Purpose

components/

Reusable UI components.

Examples:

Button.jsx
Navbar.jsx
Loader.jsx
Modal.jsx

pages/

Page-level components.

Examples:

Home.jsx
Login.jsx
Dashboard.jsx

services/

All API calls.

Example:

authService.js
roastService.js

No axios calls inside pages.

hooks/

Custom hooks.

Examples:

useAuth.js
useRoast.js

utils/

Helper functions.

Examples:

formatDate.js
calculateScore.js