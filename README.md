# MERN Stack Demo - Task Manager

A portfolio project demonstrating full-stack JavaScript development with React, Express, and TypeScript.

**Live Demo:** https://mern.portfolio.redshadegames.com

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS
- **Backend:** Express.js, Node.js, TypeScript
- **Deployment:** Nginx reverse proxy, Supervisor

## Features

- RESTful API with full CRUD operations
- Kanban-style task board UI
- Real-time status updates
- Responsive design
- TypeScript on both frontend and backend

## Project Structure

```
mern-demo/
├── client/                 # React Vite frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── api.ts          # API client
│   │   ├── types.ts        # TypeScript types
│   │   └── App.tsx         # Main app component
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── data.ts         # In-memory data store
│   │   ├── types.ts        # TypeScript types
│   │   └── index.ts        # Express server
│   └── package.json
└── package.json            # Root workspace config
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Install all dependencies
npm install
```

### Development

```bash
# Run both frontend and backend in development mode
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### Production Build

```bash
# Build both client and server
npm run build

# Start production server
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | List all tasks |
| GET | /api/tasks/:id | Get single task |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| POST | /api/tasks/reset | Reset to sample data |
| GET | /api/health | Health check |

## Notes

- Data is stored in-memory and resets on server restart (intentional for demo)
- This is a public repository - no secrets in code

## License

MIT
