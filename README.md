# ⚓ EquipTrack — Real-Time Equipment Tracker

![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-5.2-092E20?logo=django&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-7-DC382D?logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![WebSockets](https://img.shields.io/badge/Real--Time-WebSockets-00A6A6)

> 🚀 **Full Stack Developer Intern — Take-Home Assignment for EyeROV Technologies**

A real-time equipment management application built using React and Django REST Framework. The application enables users to manage equipment records, monitor equipment status, and synchronize updates instantly across multiple browser sessions using WebSockets.

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [🏗️ System Architecture](#️-system-architecture)
- [📂 Project Structure](#-project-structure)
- [🗄️ Database Design](#️-database-design)
- [🔌 API Documentation](#-api-documentation)
- [⚡ Real-Time Communication](#-real-time-communication)
- [🐳 Installation and Setup](#-installation-and-setup)
- [🧪 Testing and Verification](#-testing-and-verification)
- [📸 Application Screenshots](#-application-screenshots)
- [👩‍💻 Author](#-author)

---

## ✨ Features

### 📦 Equipment Management
- Create new equipment records.
- View and manage equipment inventory.
- Edit equipment details.
- Delete equipment records.
- Track equipment name, type, and status.

### ⚡ Real-Time Synchronization
- WebSocket communication using Django Channels.
- Redis-powered channel layer.
- Automatic event broadcasting when equipment is created, updated, or deleted.
- Synchronization across multiple open browser tabs without manual refreshing.

### 🔐 Authentication
- Login using username and password.
- JWT access and refresh token generation.
- Authentication for protected equipment API endpoints.

### 📊 Interactive Dashboard
- Total equipment statistics.
- Available, In Use, and Maintenance status counts.
- Equipment status distribution.
- Equipment search functionality.
- Responsive marine-inspired dashboard interface.

### 🐳 Docker Support
- Containerized React frontend.
- Containerized Django backend.
- PostgreSQL database container.
- Redis container.
- Single-command application startup using Docker Compose.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS, Custom CSS |
| Icons | Lucide React |
| API Client | Axios |
| Backend | Python, Django |
| REST API | Django REST Framework |
| Authentication | JWT, SimpleJWT |
| Database | PostgreSQL |
| Real-Time Communication | Django Channels, WebSockets |
| Message Layer | Redis |
| ASGI Server | Daphne |
| Containerization | Docker, Docker Compose |

---

## 🏗️ System Architecture

```text
                   User Browser
                        |
                 React Dashboard
                        |
                  Axios Requests
                        |
                Django REST API
                        |
                 Django Backend
                        |
                   PostgreSQL
                        |
                 Equipment Events
                        |
                      Redis
                        |
                 Django Channels
                        |
                    WebSocket
                        |
              Connected Browser Tabs
```

### 🔄 Application Workflow

1. The user performs an equipment operation through the React dashboard.
2. Axios sends an HTTP request to the Django REST API.
3. Django validates the request and performs the database operation.
4. Django broadcasts an event through the Redis-backed Channels layer.
5. Django Channels delivers the event to connected WebSocket clients.
6. The frontend refreshes its equipment data automatically.

---

## 📂 Project Structure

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

---

## 🗄️ Database Design

The application uses PostgreSQL to persist equipment information.

### Equipment Model

| Field | Data Type | Description |
|---|---|---|
| id | BigAutoField | Unique equipment identifier |
| name | CharField | Equipment name |
| type | CharField | Equipment category |
| status | CharField | Current equipment status |
| created_at | DateTimeField | Record creation timestamp |
| updated_at | DateTimeField | Last modification timestamp |

### Equipment Status

| Status | Description |
|---|---|
| `AVAILABLE` | Equipment is available for use |
| `IN_USE` | Equipment is currently in use |
| `MAINTENANCE` | Equipment requires maintenance |

---

## 🔌 API Documentation

**Base URL:** `http://localhost:8000/api/`

### 🔐 Authentication Endpoint

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login/` | Authenticate user and generate JWT tokens |

Example request:

```json
{
  "username": "your_username",
  "password": "your_password"
}
```

### 📦 Equipment Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/equipment/` | Retrieve all equipment |
| POST | `/equipment/` | Create equipment |
| GET | `/equipment/{id}/` | Retrieve equipment by ID |
| PATCH | `/equipment/{id}/` | Partially update equipment |
| PUT | `/equipment/{id}/` | Update equipment |
| DELETE | `/equipment/{id}/` | Delete equipment |

**Authorization Header:**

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

---

## ⚡ Real-Time Communication

**WebSocket Endpoint:**

```text
ws://localhost:8000/ws/equipment/
```

The application uses Django Channels and Redis to broadcast equipment events to connected browser sessions.

### Supported Events

- `created`
- `updated`
- `deleted`

### Example WebSocket Event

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

When an event is received, the frontend automatically retrieves the latest equipment records.

---

## 🐳 Installation and Setup

### Prerequisites

- Docker Desktop
- Git
- Modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/Pushpa2-ai/equipment-tracker.git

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

**Note:** Docker Compose overrides the database and Redis connection settings for container communication. These local values are intended for running the backend outside Docker.

Never commit environment files or secret credentials to GitHub.

### 3. Build and Start the Application

Run from the project root:

```bash
docker compose up --build -d
```

This starts four services:

| Service | Technology |
|---|---|
| Frontend | React + Vite |
| Backend | Django + Daphne |
| Database | PostgreSQL 17 |
| Cache / Messaging | Redis 7 |

### 4. Create a Superuser

```bash
docker compose exec backend python manage.py createsuperuser
```

Follow the prompts to create your login credentials.

### 5. Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5174 |
| Backend API | http://localhost:8000/api/ |
| Django Admin | http://localhost:8000/admin/ |
| WebSocket | ws://localhost:8000/ws/equipment/ |

Log in using the superuser credentials created above.

### 🐳 Useful Docker Commands

**Check running containers**

```bash
docker compose ps
```

**View application logs**

```bash
docker compose logs -f
```

**Restart services**

```bash
docker compose restart
```

**Stop services**

```bash
docker compose down
```

---

## 🧪 Testing and Verification

The following workflows have been manually verified:

- User login through the React frontend.
- Equipment creation and retrieval.
- Equipment editing and deletion.
- Equipment status changes.
- WebSocket connection and event broadcasting.
- Real-time synchronization across two browser tabs.
- PostgreSQL database integration.
- Redis-backed communication.
- Docker Compose startup and integration.

---

## 📸 Application Screenshots

### 1. Dashboard

![EquipTrack Dashboard](docs/screenshots/dashboard.png)

### 2. Equipment Inventory

![Equipment Inventory](docs/screenshots/equipment-inventory.png)

### 3. Equipment Management

![Equipment Management](docs/screenshots/equipment-management.png)

---

## 👩‍💻 Author

**Pushpa Kumari**

B.Tech — Artificial Intelligence and Data Science

- **GitHub:** [Pushpa2-ai](https://github.com/Pushpa2-ai)
- **LinkedIn:** [Pushpa Kumari](https://www.linkedin.com/in/pushpa-kumari-803226259/)
- **Portfolio:** [Personal Portfolio](https://pushpa-portfolio-six.vercel.app/)

---

<p align="center">
  **EquipTrack — Real-Time Equipment Management**
</p>