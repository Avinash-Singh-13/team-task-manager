# Team Task Manager

A full-stack collaborative Team Task Management Web Application built for the coding assessment.

## Features

- Signup with name, email, and password
- Secure login using JWT
- Password hashing with bcrypt
- Project creation
- Project creator automatically becomes Admin
- Admin can add and remove members
- Members can view projects they belong to
- Admin can create, assign, and delete tasks
- Tasks include title, description, due date, and priority
- Status workflow: `To Do`, `In Progress`, `Done`
- Members can view and update assigned tasks only
- Dashboard with total tasks, tasks by status, tasks per user, and overdue tasks
- PostgreSQL database with proper relationships
- REST API backend
- Railway deployment configuration

## Assessment Checklist

| Requirement | Status |
| --- | --- |
| Signup with Name, Email, Password | Done |
| Secure login | Done |
| Create projects | Done |
| Creator becomes Admin | Done |
| Admin add/remove members | Done |
| Members view assigned projects | Done |
| Create tasks with Title, Description, Due Date, Priority | Done |
| Assign tasks to users | Done |
| Update status: To Do, In Progress, Done | Done |
| Dashboard total tasks | Done |
| Dashboard tasks by status | Done |
| Dashboard tasks per user | Done |
| Dashboard overdue tasks | Done |
| Admin role-based access | Done |
| Member assigned-task access | Done |
| RESTful APIs | Done |
| SQL database relationships | Done |
| Validations and error handling | Done |
| Railway deployment config | Done |

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL
- Authentication: JWT
- Validation: Zod
- Deployment: Railway

## Database Tables

- `users`
- `projects`
- `project_members`
- `tasks`

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a PostgreSQL database:

   ```text
   team_task_manager
   ```

3. Create `.env` from `.env.example`:

   ```env
   DATABASE_URL=postgresql://postgres:your_password@localhost:5432/team_task_manager
   JWT_SECRET=your_long_random_secret
   PORT=3000
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

5. Open:

   ```text
   http://localhost:5173
   ```

## Railway Deployment

1. Push the project to GitHub.
2. Create a Railway project from the GitHub repository.
3. Add Railway PostgreSQL.
4. Add environment variables:

   ```text
   DATABASE_URL
   JWT_SECRET
   NODE_ENV=production
   ```

5. Railway uses:

   ```text
   Build: npm install && npm run build
   Start: npm start
   ```

## Demo Video Points

- Signup and login
- Create project
- Explain creator becomes Admin
- Add member by email
- Create task with due date and priority
- Assign task to member
- Update task status
- Show dashboard metrics
- Explain Admin vs Member permissions
- Explain Railway environment variables
