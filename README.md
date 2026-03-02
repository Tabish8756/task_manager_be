# Task Manager API

A Node.js RESTful API for managing projects, tasks, and users. Built with Express and MongoDB (Mongoose).

## Features
- User authentication and authorization
- CRUD operations for projects and tasks
- Task filtering and search
- Pagination for tasks
- Patch update for user details

## Project Structure
```
package.json
src/
  controllers/
    project.ts
    task.ts
    user.ts
  db/
    init.ts
  middleware/
    authorization.ts
  models/
    project-model.ts
    task-model.ts
    user-model.ts
  routes/
    project-route.ts
    task.ts
    user-routes.ts
  utils/
    jwt.ts
```

## Getting Started

### Prerequisites
- Node.js
- MongoDB

### Installation
1. Clone the repository
2. Run `npm install`
3. Configure your MongoDB connection in `src/db/init.ts`
4. Start the server: `npm run dev`

### API Endpoints
#### Project
- `GET /api/project/details` - Get project details with task pagination and filtering
- `POST /api/project` - Create a new project

#### Task
- `GET /api/task` - Get tasks
- `POST /api/task` - Create a new task

#### User
- `PATCH /api/user` - Update user details

## Environment Variables
- Configure your MongoDB URI and JWT secret in a `.env` file

## License
MIT
