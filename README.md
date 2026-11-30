# OneSkill

OneSkill is a learning-roadmap web app for exploring skills, following topic-based learning plans, opening curated resources, practicing questions, and tracking completed topics.

## Features

- Browse and search a seeded catalog of learning paths.
- View ordered topics, estimated study time, difficulty, learning resources, and practice questions.
- Register or log in to the local demo and record topic completion.
- Run the React frontend and Spring Boot API locally with an H2 file database.

## Technology

- **Frontend:** React, Vite, React Router, Axios, Tailwind CSS
- **Backend:** Java 17, Spring Boot 3.2, Spring Data JPA
- **Development database:** H2 (file based)

## Run locally

### Requirements

- Java 17 or newer
- Node.js and npm

### Start the backend

From the repository root, open a terminal and run:

```powershell
cd backend
New-Item -ItemType Directory -Force data
./mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8090`. The H2 console is available at `http://localhost:8090/h2-console` during local development.

### Start the frontend

In a second terminal, from the repository root:

```powershell
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The frontend calls the API at `http://localhost:8090/api`.

## API overview

- `GET /api/skills` — list skills
- `GET /api/skills/search?query=...` — search skills
- `GET /api/skills/{id}/roadmap` — load a skill roadmap
- `GET /api/topics/{id}/resources` — load topic resources
- `GET /api/topics/{id}/practice` — load practice questions
- `GET /api/progress/{userId}/skill/{skillId}` — read topic completion
- `POST /api/progress/{userId}/topic/{topicId}` — mark a topic complete
- `POST /api/users/register` and `POST /api/users/login` — demo account flows

## Repository layout

```text
backend/   Spring Boot API and local H2 data directory
frontend/  React/Vite application
```

The local H2 database is generated under `backend/data/` and is intentionally excluded from version control. Seed data is created by the backend on first run.

## Security note

This is an MVP prototype. The current registration and login code stores and compares passwords as plain text and does not provide production-grade authentication. Do not use real credentials or deploy this application as-is.
