# Todo Backend API

A RESTful API built with TypeScript, ExpressJS, and MongoDB for CRUD todos.

## 1. Prerequisites

### 1.1 Installation

Before running this application, make sure you have the following installed:

- **NodeJS**
- **npm** or **yarn**
- **MongoDB** (local install)

### 1.2 MongoDB Setup

1. **Install MongoDB**:
   - [Link](https://docs.mongodb.com/manual/installation/)

2. **Start MongoDB service**:
   ```bash
   # On MacOS/Linux
   sudo systemctl start mongod
   
   # On Windows
   net start MongoDB
   
   # Or start MongoDB manually
   mongod
   ```

3. **Verify MongoDB is running**:
   ```bash
   mongo
   # or
   mongosh
   ```

## 2. Configuration

### 2.1 Database Configuration
The application connects to MongoDB at `mongodb://localhost:27017/todo-app`

### 2.2 Port Configuration
The server runs on port `3000` by default.

## 3. Running application

1. **Clone the repo**:
   ```bash
   git clone git@github.com:tran-haison/code-challenge.git
   cd problem5
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the application**:
   ```bash
   npm run dev
   ```

> The server will start on `http://localhost:3000`

## 4. API Documentation

### 4.1 Base URL
```
http://localhost:3000/api/todos
```

### 4.2 Endpoints

#### 1. Create a Todo
**POST** `/api/todos`

**Request Body:**
```json
{
  "title": "Complete code challenge",
  "description": "Finish the code challenge",
  "completed": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Complete code challenge",
    "description": "Finish the code challenge",
    "completed": false,
    "createdAt": "2025-07-31T10:30:00.000Z",
    "updatedAt": "2025-07-31T10:30:00.000Z"
  },
  "message": "Todo created successfully"
}
```

#### 2. Get Todos (with filters)
**GET** `/api/todos`

**Query Parameters:**
- `completed` (boolean): Filter by completion status
- `search` (string): Search in title and description
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `sortBy` (string): Field to sort by (default: createdAt)
- `sortOrder` (string): asc or desc (default: desc)

**Examples:**
```
GET /api/todos
GET /api/todos?completed=true
GET /api/todos?search=work&page=1&limit=5
GET /api/todos?sortBy=title&sortOrder=asc
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "Complete code challenge",
      "description": "Finish the code challenge",
      "completed": false,
      "createdAt": "2025-07-31T10:30:00.000Z",
      "updatedAt": "2025-07-31T10:30:00.000Z"
    }
  ],
  "message": "Get todos successfully"
}
```

#### 3. Get Todo by ID
**GET** `/api/todos/:id`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Complete code challenge",
    "description": "Finish the code challenge",
    "completed": false,
    "createdAt": "2025-07-31T10:30:00.000Z",
    "updatedAt": "2025-07-31T10:30:00.000Z"
  },
  "message": "Get todo successfully"
}
```

#### 4. Update Todo
**PUT** `/api/todos/:id`

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Updated title",
    "description": "Updated description",
    "completed": true,
    "createdAt": "2025-07-31T10:30:00.000Z",
    "updatedAt": "2025-07-31T11:30:00.000Z"
  },
  "message": "Todo updated successfully"
}
```

#### 5. Delete Todo
**DELETE** `/api/todos/:id`

**Response:**
```json
{
  "success": true,
  "message": "Todo deleted successfully"
}
```

## 5. Test API

### Example cURL commands:

```bash
# Create a todo
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Test todo", "description": "Test description"}'

# Get all todos
curl http://localhost:3000/api/todos

# Get a todo by ID
curl http://localhost:3000/api/todos/<todo-id>

# Update a todo
curl -X PUT http://localhost:3000/api/todos/<todo-id> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete a todo
curl -X DELETE http://localhost:3000/api/todos/<todo-id>
```
