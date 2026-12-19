# EquipTrack | Real-Time Equipment Tracker

**A Full-Stack Equipment Management Application**

Built as a take-home assignment for EyeROV Technologies.

\<p align="center">   React · Django REST Framework · PostgreSQL · Django Channels · Redis · Docker \</p>

---

## Overview

EquipTrack is a full-stack web application developed to manage and monitor equipment through a centralized dashboard.

The application allows authenticated users to add, view, edit, and delete equipment records. Each equipment record contains a name, type, and status.

A real-time communication system using WebSockets ensures that equipment changes are automatically reflected across all connected browser tabs without requiring manual page refreshes.

The application also includes JWT-based login and a Docker Compose configuration for running the complete application.

## Features

### Equipment Management

- Add new equipment records.
- View all registered equipment.
- Edit existing equipment details.
- Delete equipment records.
- Track equipment name, type, and status.

### Real-Time Updates

- WebSocket-based communication using Django Channels.
- Redis-powered channel layer.
- Automatic event broadcasting when equipment records are created, updated, or deleted.
- Automatic inventory synchronization across multiple open browser tabs.

### Authentication

- User login using username and password.
- JWT access and refresh token generation.
- Authentication for protected equipment API endpoints.

### Dashboard

- Equipment inventory overview.
- Total equipment count.
- Available, In Use, and Maintenance statistics.
- Equipment status distribution.
- Search functionality.
- Responsive dashboard interface.

### Docker Support

- Containerized frontend and backend.
- PostgreSQL database container.
- Redis container.
- Docker Compose orchestration.

## Technology Stack

| Component        | Technology               |
| ---------------- | ------------------------ |
| Frontend         | React.js, Vite           |
| Styling          | Tailwind CSS, Custom CSS |
| Icons            | Lucide React             |
| API Client       | Axios                    |
| Backend          | Python, Django           |
| REST API         | Django REST Framework    |
| Authentication   | JWT, SimpleJWT           |
| Database         | PostgreSQL               |
| WebSockets       | Django Channels          |
| Channel Layer    | Redis                    |
| ASGI Server      | Daphne                   |
| Containerization | Docker, Docker Compose   |

## Application Architecture

```text
                  Browser
                     |
              React Dashboard
                     |
                Axios API
                     |
             Django REST API
                     |
              Django Backend
                     |
                 PostgreSQL
                     |
              Equipment Events
                     |
                Redis Layer
                     |
              Django Channels
                     |
                  WebSocket
                     |
          All Connected Browser Tabs
```

### Real-Time Update Workflow

1. A user performs an equipment operation through the dashboard.
2. The frontend sends the request to the Django REST API.
3. Django validates the request and performs the database operation.
4. Django broadcasts the corresponding event through the Redis-backed channel layer.
5. Django Channels delivers the event to connected WebSocket clients.
6. Each connected dashboard refreshes its equipment data automatically.

This keeps equipment information synchronized across multiple browser tabs.

## Database Design

The application uses PostgreSQL to store equipment records.

### Equipment Model

| Field      | Data Type     | Description               |
| ---------- | ------------- | ------------------------- |
| id         | BigAutoField  | Primary key               |
| name       | CharField     | Equipment name            |
| type       | CharField     | Equipment type            |
| status     | CharField     | Current equipment status  |
| created_at | DateTimeField | Record creation timestamp |
| updated_at | DateTimeField | Last update timestamp     |

### Equipment Status Values

| Status      | Description                    |
| ----------- | ------------------------------ |
| AVAILABLE   | Equipment is available         |
| IN_USE      | Equipment is currently in use  |
| MAINTENANCE | Equipment requires maintenance |

## REST API Documentation

**Base URL**

```text
http://localhost:8000/api/
```

### Authentication API

| Method | Endpoint       | Description                               |
| ------ | -------------- | ----------------------------------------- |
| POST   | `/auth/login/` | Authenticate user and generate JWT tokens |

Example request:

```json
{
  "username": "your_username",
  "password": "your_password"
}
```

### Equipment APIs

| Method | Endpoint           | Description                |
| ------ | ------------------ | -------------------------- |
| GET    | `/equipment/`      | Retrieve all equipment     |
| POST   | `/equipment/`      | Create equipment           |
| GET    | `/equipment/{id}/` | Retrieve equipment by ID   |
| PATCH  | `/equipment/{id}/` | Partially update equipment |
| PUT    | `/equipment/{id}/` | Update equipment           |
| DELETE | `/equipment/{id}/` | Delete equipment           |

Protected API requests require the JWT access token:

```text
Authorization: Bearer <access_token>
```

### Example Equipment Request

```json
{
  "name": "Inspection ROV",
  "type": "ROV",
  "status": "AVAILABLE"
}
```

## WebSocket Communication

**WebSocket URL**

```text
ws://localhost:8000/ws/equipment/
```

The application uses Django Channels and Redis to broadcast equipment events to connected clients.

### Supported Events

- `created`
- `updated`
- `deleted`

Example event payload:

```json
{
  "event": "updated",
  "equipment": {
    "id": 1,
    "name": "Inspection ROV",
    "type": "ROV",
    "status": "IN_USE"
  }
}
```

When an event is received, the frontend automatically retrieves the latest equipment list.

## Project Structure

```text
equipment-tracker/
│
├── backend/
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── asgi.py
│   │
│   ├── accounts/
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   │
│   ├── equipment/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── consumers.py
│   │   ├── routing.py
│   │   └── urls.py
│   │
│   ├── Dockerfile
│   ├── requirements.txt
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## Installation and Setup

### Prerequisites

- Docker Desktop
- Git
- A modern web browser

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd equipment-tracker
```

### 2. Configure Environment Variables

Create a `backend/.env` file:

```env
DJANGO_SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=equipment_tracker
DB_USER=postgres
DB_PASSWORD=your-database-password
DB_HOST=localhost
DB_PORT=5432

REDIS_URL=redis://127.0.0.1:6380/0
```

**Note:** When using Docker Compose, the database and Redis connection settings are overridden by the Docker service configuration. The values above are for local backend development.

Never commit `.env` files or production secrets to GitHub.

### 3. Build and Start the Application

Run the following command from the project root:

```bash
docker compose up --build -d
```

Docker Compose starts four services:

| Service  | Description              |
| -------- | ------------------------ |
| Frontend | React development server |
| Backend  | Django and Daphne        |
| Database | PostgreSQL 17            |
| Redis    | Redis 7                  |

### 4. Create a Superuser

```bash
docker compose exec backend python manage.py createsuperuser
```

Follow the prompts to create your login account.

### 5. Access the Application

| Service      | Address                                                      |
| ------------ | ------------------------------------------------------------ |
| Frontend     | [http://localhost:5174](http://localhost:5174)               |
| Backend API  | [http://localhost:8000/api/](http://localhost:8000/api/)     |
| Django Admin | [http://localhost:8000/admin/](http://localhost:8000/admin/) |
| WebSocket    | ws\://localhost:8000/ws/equipment/                           |

Log in using the superuser credentials created in the previous step.

## Useful Docker Commands

Start the application:

```bash
docker compose up -d
```

Rebuild containers:

```bash
docker compose up --build -d
```

Check container status:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs -f
```

Stop the application:

```bash
docker compose down
```

## Verification

The following application workflows have been manually verified:

- User login using JWT authentication.
- Equipment creation, listing, editing, and deletion.
- Equipment status changes.
- WebSocket connection and event broadcasting.
- Automatic synchronization across multiple browser tabs.
- PostgreSQL integration.
- Redis-backed real-time communication.
- Docker Compose startup and application integration.

## Screenshots

Add actual screenshots of the running application in the following directory:

```text
docs/
└── screenshots/
    ├── dashboard.png
    ├── equipment-inventory.png
    └── equipment-management.png
```

### Dashboard



### Equipment Inventory



## Future Improvements

- Equipment assignment and return management.
- Maintenance history and scheduling.
- Role-based access control.
- Advanced inventory filtering and reporting.
- Automated backend and frontend test coverage.

## Author

**Pushpa Kumari**

B.Tech — Artificial Intelligence and Data Science

- **GitHub:** [Pushpa2-ai](https://github.com/Pushpa2-ai)
- **LinkedIn:** [Pushpa Kumari](https://www.linkedin.com/in/pushpa-kumari-803226259/)
- **Portfolio:** [Personal Portfolio](https://pushpa-portfolio-six.vercel.app/)

---

\<p align="center">
&#x20; Built with React, Django, PostgreSQL, WebSockets and Redis.
\</p>
