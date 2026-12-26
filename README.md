# Intervexa — Multi-Agent AI Interview Platform

Intervexa is a MERN-based multi-agent AI platform designed to help candidates prepare for technical interviews, build and evaluate resumes, and improve their skills through personalized learning recommendations.

Built using **React, Node.js, Express, MongoDB, Redis, LangGraph and Groq**, Intervexa combines microservices architecture with AI-powered agents to deliver an integrated interview preparation experience.

## ✨ Features

### 1. Resume Management
- **Resume Builder:** Create and manage professional resumes using a structured resume editor.
- **PDF Export:** Download resumes in PDF format.
- **Resume Scorer:** Analyse resumes and evaluate their quality using an AI-powered scoring workflow.
- **Resume Parsing:** Upload and extract information from existing PDF resumes.

### 2. AI Mock Interviews
- Conduct role-specific technical and HR mock interviews.
- Generate interview questions based on the selected job role.
- Interact with an AI-powered interviewer.
- Store and access interview history.

### 3. AI-Powered Feedback
- Analyse interview responses.
- Evaluate candidate performance.
- Identify strengths and areas requiring improvement.
- Generate actionable feedback to improve interview readiness.

### 4. Personalized Learning Roadmaps
- Generate personalized learning recommendations based on the candidate's goals and performance.
- Identify skills that need improvement.
- Suggest structured learning paths to strengthen technical knowledge.

## 🏗️ Architecture

Intervexa follows a **microservices architecture** with a centralized API Gateway that handles communication between the frontend and independent backend services.

### System Architecture

```text
                  React + Vite Frontend
                          |
                          v
                     API Gateway
                          |
             +------------+------------+
             |            |            |
             v            v            v
         Auth Service  Resume Service  Interview Service
             |            |            |
             v            v            v
          Firebase     LangGraph     LangGraph
          MongoDB       + Groq         + Groq
             |            |            |
             +------------+------------+
                          |
                    Shared Redis
```

### Backend Services

| Service | Responsibilities |
|---|---|
| API Gateway | Centralized request routing and communication using Express HTTP Proxy. |
| Auth Service | Firebase authentication, Redis-backed session management and user management. |
| Resume Service | Resume creation, PDF parsing, PDF export and AI-powered resume scoring. |
| Interview Service | AI mock interviews, interview feedback and personalized learning roadmaps. |

### AI Agent Architecture

Intervexa uses LangGraph to orchestrate specialized AI agents.

| Agent | Responsibility |
|---|---|
| Resume Scorer Agent | Evaluates resumes and generates AI-powered scoring and analysis. |
| Interviewer Agent | Conducts role-specific technical and HR mock interviews. |
| Feedback Agent | Analyses interview performance and generates actionable feedback. |
| Roadmap Agent | Generates personalized learning recommendations based on candidate requirements and performance. |

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router
- Firebase SDK
- Motion
- Recharts
- Monaco Editor

### Backend
- Node.js
- Express 5
- MongoDB
- Mongoose
- Redis
- ioredis
- Firebase Admin SDK
- Multer
- pdf-parse
- express-http-proxy

### AI & Agent Framework
- LangGraph
- LangChain Core
- Groq API
- LLM-powered multi-agent workflows

### Development Tools
- Docker
- Docker Compose
- Git and GitHub
- VS Code

## 📁 Project Structure

```text
Intervexa/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   │
│   ├── gateway/
│   │   ├── src/
│   │   └── package.json
│   │
│   ├── services/
│   │   ├── auth/
│   │   │   ├── controllers/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   └── package.json
│   │   │
│   │   ├── resume/
│   │   │   ├── controllers/
│   │   │   ├── routes/
│   │   │   └── package.json
│   │   │
│   │   └── interview/
│   │       ├── agents/
│   │       ├── controllers/
│   │       ├── models/
│   │       ├── routes/
│   │       └── package.json
│   │
│   ├── shared/
│   │   └── redis/
│   │
│   ├── docker-compose.yml
│   └── package.json
│
└── README.md
```

*Note: Directory names are representative; adjust them to match the actual repository structure.*

## ⚙️ Prerequisites

Make sure you have the following installed:

- Node.js (v18 or later; tested with Node.js v22)
- npm
- MongoDB instance
- Docker and Docker Compose
- Firebase project
- Groq API key

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Intervexa
```

### 2. Start Redis Using Docker

Navigate to the backend directory:

```bash
cd backend
docker compose up -d
```

This starts the Redis container using the configuration defined in `docker-compose.yml`.

### 3. Install Dependencies

Install dependencies separately in each project directory:

```bash
# Backend root
cd backend
npm install

# API Gateway
cd gateway
npm install

# Auth Service
cd ../services/auth
npm install

# Resume Service
cd ../resume
npm install

# Interview Service
cd ../interview
npm install

# Frontend
cd ../../../frontend
npm install
```

### 4. Configure Environment Variables

Create the required `.env` files in the respective directories.

| Location | Purpose |
|---|---|
| `backend/gateway/.env` | API Gateway configuration and service URLs. |
| `backend/services/auth/.env` | Authentication, MongoDB and Redis configuration. |
| `backend/services/resume/.env` | Resume service and Groq API configuration. |
| `backend/services/interview/.env` | Interview service and Groq API configuration. |
| `frontend/.env` | Firebase client configuration. |

Refer to the respective service configurations for the exact required variable names.

**Firebase Setup:**
1. Create a Firebase project.
2. Enable the required authentication providers.
3. Configure Firebase in the frontend.
4. Configure Firebase Admin SDK credentials in the Auth Service.

**Groq Setup:**
1. Create an account at [Groq Console](https://console.groq.com/).
2. Generate an API key.
3. Configure the key in the relevant backend service environment files.

**Important:** Never commit `.env` files, Firebase service-account credentials or API keys to GitHub. Use `.env.example` files containing placeholders to document required configuration.

### 5. Run the Application

Start each service in a separate terminal.

**Terminal 1 — API Gateway**

```bash
cd backend/gateway
npm run dev
```

**Terminal 2 — Auth Service**

```bash
cd backend/services/auth
npm run dev
```

**Terminal 3 — Resume Service**

```bash
cd backend/services/resume
npm run dev
```

**Terminal 4 — Interview Service**

```bash
cd backend/services/interview
npm run dev
```

**Terminal 5 — Frontend**

```bash
cd frontend
npm run dev
```

Once all services are running, access the frontend using the local development URL provided by Vite.

## 🧠 How Intervexa Works

1. **Authentication:** Users authenticate through Firebase Authentication.
2. **Resume Management:** Users create, upload, analyse and download resumes.
3. **Interview Preparation:** Users participate in AI-powered mock interviews tailored to their target roles.
4. **Performance Analysis:** The Feedback Agent evaluates interview responses and identifies improvement areas.
5. **Learning Recommendations:** The Roadmap Agent generates personalized learning recommendations to help candidates improve their skills.

## 🔐 Security

- Firebase Authentication for user identity verification.
- Redis-backed session management.
- Protected backend API routes.
- Environment-based configuration for sensitive credentials.
- Server-side validation and authentication checks.

## 🛣️ Future Improvements

- Enhanced AI interview evaluation and analytics.
- More personalized learning recommendations.
- Improved interview performance tracking.
- Production deployment and scalability improvements.

## 👩‍💻 Author

**Srinjani Roy Chowdhury**

- GitHub: https://github.com/SrinjaniRoyChowdhury
- LinkedIn: https://www.linkedin.com/in/srinjani/

---

⭐ If you find Intervexa interesting, consider giving the repository a star!