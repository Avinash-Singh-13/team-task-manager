# Team Task Manager

A full-stack collaborative Team Task Management Web Application built for the coding assessment.

## ✨ Features

### 🔐 Authentication
- Signup with Name, Email, Password
- Secure Login using JWT
- Password hashing with bcrypt

### 📁 Project Management
- Create projects
- Project creator automatically becomes **Admin**
- Admin can:
  - Add members
  - Remove members
- Members can view only projects they belong to

### ✅ Task Management
- Create tasks with:
  - Title
  - Description
  - Due Date
  - Priority (Low, Medium, High)
- Assign tasks to users
- Update task status:
  - 🟡 To Do
  - 🔵 In Progress
  - 🟢 Done

### 📊 Dashboard
- Total tasks overview
- Tasks grouped by status
- Tasks per user
- Overdue tasks tracking

### 🔒 Role-Based Access
| Role   | Permissions |
|--------|------------|
| Admin  | Manage users + tasks |
| Member | Member | View assigned projects and view/update assigned tasks only |

---

## 🛠️ Tech Stack

| Layer      | Technology |
|------------|-----------|
| Frontend   | React + Vite |
| Backend    | Node.js + Express |
| Database   | PostgreSQL |
| Auth       | JWT |
| Validation | Zod |
| Deployment | Railway |

---

## 🗄️ Database Schema

- `users`
- `projects`
- `project_members`
- `tasks`

---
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

