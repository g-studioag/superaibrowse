# My AI App

Welcome to your own personal AI assistant web application! This project provides a full-stack, production-ready foundation for building and deploying a chat-based AI application.

It includes a secure Node.js/Express backend with JWT authentication and a sleek, responsive React frontend built with Vite and styled with TailwindCSS.

## Features

- **Secure Backend**: Node.js and Express backend with JWT-based authentication, password hashing, and input validation.
- **AI Integration**: A dedicated route to connect to an external AI service.
- **Database**: MongoDB for storing user data and conversation history.
- **Modern Frontend**: A fast and responsive UI built with React (Vite) and TailwindCSS.
- **Protected Routes**: Dashboard is only accessible to authenticated users.
- **Containerized**: (Optional) Full Docker and Docker Compose setup for easy, one-command deployment.

## Project Structure

```
my-ai-app/
├── backend/
├── frontend/
├── docs/
├── .gitignore
└── docker-compose.yml
```

## Getting Started

You can run this project in two ways: locally for development or using Docker for a production-like environment.

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/try/download/community) (if running locally without Docker)
- [Docker](https://www.docker.com/products/docker-desktop) (if using the Docker setup)

---

### Method 1: Running Locally

#### 1. Backend Setup

First, navigate to the backend directory:
```bash
cd my-ai-app/backend
```

Install the dependencies:
```bash
npm install
```

Next, you need to create a `.env` file in the `my-ai-app/backend/` directory. This file will store your secret keys.
```
# .env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai-app
JWT_SECRET=your_super_secret_jwt_key
AI_API_KEY=your_ai_api_key_from_openai_or_another_service
```

- **`MONGO_URI`**: Your MongoDB connection string. `mongodb://localhost:27017/ai-app` is standard for a local MongoDB instance.
- **`JWT_SECRET`**: A long, random string used to sign authentication tokens.
- **`AI_API_KEY`**: Your API key from your chosen AI provider (e.g., OpenAI).

Once the `.env` file is created, you can start the backend server:
```bash
npm start
```
The backend will be running on `http://localhost:5000`.

#### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd my-ai-app/frontend
```

Install the dependencies:
```bash
npm install
```

Next, create a `.env.local` file in the `my-ai-app/frontend/` directory.
```
# .env.local
VITE_API_BASE_URL=http://localhost:5000/api
```
This tells the frontend where to send its API requests.

Now, start the frontend development server:
```bash
npm run dev
```
The frontend will be running on `http://localhost:5173` (or another port if 5173 is busy). You can now open this URL in your browser!

---

### Method 2: Running with Docker

This is the easiest way to get started, as it handles the database and networking for you.

#### 1. Setup Environment Variables

You still need to create the `.env` file for the backend. Follow the instructions in "Backend Setup" above to create `my-ai-app/backend/.env`.

**Important**: For the Docker setup, the `MONGO_URI` in your `.env` file **must** be:
`MONGO_URI=mongodb://mongo:27017/ai-app`
This is because the backend service will connect to the `mongo` service within Docker's network.

The frontend's `.env.local` is not required for the Docker build, as the container will be configured to talk to the backend directly.

#### 2. Build and Run

From the root `my-ai-app/` directory, run the following command:
```bash
docker-compose up --build
```
This will:
- Build the Docker images for the frontend and backend.
- Start the frontend, backend, and MongoDB containers.

The application will be available at `http://localhost:80`. The Nginx server in the frontend container will handle routing API requests to the backend.
