# Goal Description

The goal is to build a full-stack, Trello-like project management application named "Karyam" using the MERN stack (MongoDB, Express, React, Node.js). Karyam will be a productivity-focused task board with a clean, modern, Indian-inspired minimal UI, utilizing Indigo (#4F46E5), Green (#22C55E), and a soft background (#F8FAFC), along with glassmorphism effects and dark mode support. Features include JWT authentication, dynamic board/column/task management, and smooth drag-and-drop operations.

## User Review Required

> [!WARNING]
> React Beautiful DnD is officially deprecated and has issues with React 18. I plan to use `@hello-pangea/dnd`, which is the official drop-in fork created by the community/Atlassian staff that fully supports React 18 and newer tools. Is this acceptable?

> [!IMPORTANT]
> For the React frontend, I will use Vite instead of Create React App (CRA) for much faster performance and modern tooling.

## Proposed Changes

The project will be split into two main directories: `server/` and `client/`.

### Backend: Node.js/Express (`server/`)

- Initialize `server/` with `package.json`, install dependencies: `express`, `mongoose`, `cors`, `dotenv`, `jsonwebtoken`, `bcrypt`.
- Setup MVC architecture:
  - `models/`: Mongoose schemas for `User`, `Board`, `Column`, `Task`.
  - `controllers/`: Logic for auth, boards, columns, tasks.
  - `routes/`: Express routers connecting to controllers.
  - `middleware/`: JWT verification middleware.
  - `server.js`: Express app setup, MongoDB connection, routing.

### Frontend: React.js (`client/`)

- Initialize Vite React app in `client/`, install dependencies: `react-router-dom`, `axios`, `tailwindcss`, `@hello-pangea/dnd`, `lucide-react` (for icons).
- Setup Tailwind CSS with custom theme colors configurations for Indigo and Green.
- Folder structure:
  - `components/`: Navbar, Sidebar, Board layout, Column, TaskCard, Modal components.
  - `pages/`: Login, Signup, Dashboard, BoardView, Profile.
  - `context/` or `store/`: For global state (User Auth, managing Boards).
  - `utils/`: Axios instance setup with interceptors for JWT.

### Styling & Themes

- Add CSS variables in `index.css` for light/dark mode.
- Use Tailwind's arbitrary values or extended theme in `tailwind.config.js` for colors, glassmorphism (`backdrop-blur`), and rounded styling.

## Open Questions

> [!NOTE]
> 1. Authentication and DB Configuration: Do you have an active MongoDB Atlas URI you would like me to use, or should I set it up for a local MongoDB database (`mongodb://localhost:27017/karyam`) for development purposes?
> 2. Would you like me to start by developing the core backend APIs first, and then build the frontend to consume them?

## Verification Plan

### Automated Tests
- N/A for this initial phase unless requested. Will test backend routes using local scripts or built-in test files if required.

### Manual Verification
- Start the Express server (`npm run dev`) and test all endpoints using curl or a simple client script.
- Start the Vite React app (`npm run dev`), verify routing to Login/Signup, Board Dashboard, and specific Boards.
- Interact with the UI: Drag and Drop tasks across columns, create new tasks, update priorities, and ensure the state persists after a refresh.
