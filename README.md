# 📋 Task Manager API

A simple **in-memory CRUD REST API** built with **Node.js + Express.js**. No database required — all data lives in memory while the server is running.

---

## 🗂️ Project Structure

```
task-manager-api/
├── server.js                 ← Entry point
├── package.json
├── config/
│   ├── db.js                 ← In-memory data store + helpers
│   └── swagger.js            ← Swagger/OpenAPI configuration
├── routes/
│   ├── taskRoutes.js         ← /api/tasks routes + Swagger JSDoc
│   └── statsRoutes.js        ← /api/stats routes + Swagger JSDoc
├── controllers/
│   ├── taskController.js     ← CRUD logic
│   └── statsController.js    ← Stats logic
├── middlewares/
│   ├── responseHelper.js     ← sendSuccess / sendError helpers
│   ├── errorHandler.js       ← Global error handling
│   └── notFound.js           ← 404 handler
└── docs/
    └── TaskManager.postman_collection.json
```

---

## ⚙️ Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server (with nodemon)
```bash
npm run dev
```

### 3. Start production server
```bash
npm start
```

Server runs at: **http://localhost:3000**  
Swagger Docs: **http://localhost:3000/api/docs**

---

## 🔌 API Endpoints

| Method | Endpoint              | Description                    |
|--------|-----------------------|--------------------------------|
| GET    | `/api/tasks`          | Get all tasks                  |
| GET    | `/api/tasks?title=x`  | Filter tasks by title          |
| GET    | `/api/tasks/:id`      | Get task by ID                 |
| POST   | `/api/tasks`          | Create a new task              |
| PUT    | `/api/tasks/:id`      | Update a task                  |
| DELETE | `/api/tasks/:id`      | Delete a task                  |
| GET    | `/api/stats`          | Get total/completed/pending    |

---

## 📦 Sample Request & Response

### ✅ POST /api/tasks — Create Task

**Request:**
```json
POST /api/tasks
Content-Type: application/json

{
  "title": "Learn Express",
  "completed": false
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "title": "Learn Express",
    "completed": false
  }
}
```

---

### ✅ GET /api/tasks — Get All Tasks

**Response (200):**
```json
{
  "success": true,
  "message": "3 task(s) found",
  "data": [
    { "id": "abc-1", "title": "Learn Express", "completed": false },
    { "id": "abc-2", "title": "Build a REST API", "completed": true }
  ]
}
```

---

### ✅ PUT /api/tasks/:id — Update Task

**Request:**
```json
{
  "title": "Updated Title",
  "completed": true
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": { "id": "abc-1", "title": "Updated Title", "completed": true }
}
```

---

### ❌ 404 — Task Not Found

```json
{
  "success": false,
  "message": "Task not found",
  "data": null
}
```

---

### ❌ 400 — Validation Error

```json
{
  "success": false,
  "message": "title is required and must be a non-empty string",
  "data": null
}
```

---

### ✅ GET /api/stats

```json
{
  "success": true,
  "message": "Stats retrieved successfully",
  "data": {
    "total": 3,
    "completed": 1,
    "pending": 2
  }
}
```

---

## 🧪 Postman Testing

1. Import `docs/TaskManager.postman_collection.json` into Postman
2. Set `base_url` variable to `http://localhost:3000`
3. Run **POST Create Task** first, copy the returned `id`
4. Set `task_id` variable with that ID
5. Test all other endpoints

---

## 📄 Swagger Docs

Visit **http://localhost:3000/api/docs** after starting the server.

---

## ✅ Validation Rules

| Field       | Rule                                      |
|-------------|-------------------------------------------|
| `title`     | Required, must be a non-empty string      |
| `completed` | Optional on create, must be boolean       |

---

## 🛠️ Tech Stack

- **Node.js** — Runtime
- **Express.js** — Web framework
- **uuid** — Unique IDs (stretch goal ✅)
- **swagger-jsdoc + swagger-ui-express** — API docs
- **nodemon** — Dev auto-reload