# Smart Bill Analyzer

Smart Bill Analyzer is a full-stack receipt analysis application that helps users turn bills into structured records, review totals, and compare product prices online. The project combines a Spring Boot backend with a React frontend and supports both manual bill entry and receipt upload workflows.

![Smart Bill Analyzer entry page](docs/images/entry-page.svg)

## Highlights

- Professional React interface with login, registration, bill creation, upload, and comparison pages
- JWT-secured Spring Boot API
- Manual bill entry for controlled receipt review
- Receipt upload flow with OCR support through Tess4J
- AI-assisted item parsing through Spring AI and Ollama
- Online product price lookup through Serper
- PostgreSQL persistence with JPA entities
- Paginated comparison results to keep long reports readable

## Showcase

### Bill Workspace

Create a bill manually or upload a receipt image/PDF. Once the backend creates the bill record, the frontend stores the bill ID for comparison.

![Bill workspace](docs/images/workspace-page.svg)

### Comparison Results

Comparison results are presented in a controlled panel with pagination so long online match lists do not stretch the UI.

![Comparison page](docs/images/comparison-page.svg)

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Java 21, Spring Boot, Spring Web |
| Security | Spring Security, JWT |
| Database | PostgreSQL, Spring Data JPA |
| OCR | Tess4J |
| AI Parsing | Spring AI, Ollama, Gemma |
| Price Search | Serper API |
| Build Tools | Maven Wrapper, npm |

## Architecture

![Architecture](docs/images/architecture.svg)

```mermaid
flowchart LR
  User["User"] --> React["React + Vite Frontend"]
  React --> API["Spring Boot REST API"]
  API --> Auth["JWT Auth"]
  API --> Bills["Bill Service"]
  Bills --> OCR["Tess4J OCR"]
  Bills --> AI["Ollama Gemma Parser"]
  Bills --> DB["PostgreSQL"]
  API --> Compare["Compare Service"]
  Compare --> Serper["Serper Search API"]
  Compare --> DB
```

## Entity Diagram

```mermaid
erDiagram
  USERS ||--o{ BILL : owns
  BILL ||--o{ BILL_ITEM : contains

  USERS {
    UUID id PK
    string email UK
    string password
    datetime createdAt
  }

  BILL {
    UUID id PK
    UUID user_id FK
    string storeName
    string imagePath
    string source
    decimal totalAmount
    datetime createdAt
  }

  BILL_ITEM {
    UUID id PK
    UUID bill_id FK
    string productName
    decimal quantity
    decimal unitPrice
    decimal totalPrice
    boolean manuallyEdited
  }
```

## Repository Structure

```text
AI-Bill-Analyzer/
  backend/
    src/main/java/com/smartbill/bill_analyzer/
    src/main/resources/application.properties
    pom.xml
    mvnw.cmd
  frontend/
    src/
    index.html
    package.json
    vite.config.js
  docs/images/
  .env.example
  README.md
```

## Backend Features

| Feature | Endpoint | Description |
| --- | --- | --- |
| Register | `POST /api/auth/register` | Creates a user account and returns a token |
| Login | `POST /api/auth/login` | Authenticates a user and returns a JWT |
| Manual bill | `POST /api/bills/manual` | Saves a bill from manually entered products |
| Upload bill | `POST /api/bills/upload` | Processes an uploaded image/PDF receipt |
| Compare bill | `GET /api/compare/{billId}` | Compares bill products with online prices |

## Frontend Features

- Entry page with product overview, features, tips, and authentication
- Register flow that returns users to login before entering the app
- Authenticated workspace for backend features
- Manual bill form with dynamic item rows
- Receipt upload form
- Bill result panel
- Price comparison panel with product pagination
- Token persistence with logout support

## Environment Variables

Create local environment values using `.env.example` as a reference.

```text
DB_URL=jdbc:postgresql://localhost:5432/billanalyzer
DB_USERNAME=postgres
DB_PASSWORD=your_database_password
JWT_SECRET=replace_with_a_long_random_secret
SERPER_API_KEY=your_serper_api_key
```

The backend `application.properties` reads these values using Spring placeholders.

## Getting Started

### 1. Clone

```bash
git clone https://github.com/Radha-7git/AI-Bill-Analyzer.git
cd AI-Bill-Analyzer
```

### 2. Start PostgreSQL

Create a database named `billanalyzer`, or update `DB_URL` to match your local database.

### 3. Start Ollama

The backend is configured for Ollama at:

```text
http://localhost:11434
```

Make sure the configured model is available locally:

```bash
ollama pull gemma3:4b
```

### 4. Run Backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Backend default URL:

```text
http://localhost:8080
```

### 5. Run Frontend

Open a new terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend default URL:

```text
http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:8080`.

## Frontend Proxy

`frontend/vite.config.js` forwards API requests:

```js
proxy: {
  "/api": {
    target: process.env.VITE_BACKEND_URL || "http://localhost:8080",
    changeOrigin: true,
  },
}
```

To use another backend URL:

```powershell
$env:VITE_BACKEND_URL="http://localhost:8081"
npm run dev
```

## Security Notes

- Do not commit real database passwords, JWT secrets, or API keys.
- Use `.env.example` only as a template.
- Replace `JWT_SECRET` with a long random value before deployment.
- Keep `SERPER_API_KEY` private.

## Current Status

The project is ready for local development and GitHub showcase use. The backend, frontend, documentation visuals, setup instructions, entity diagram, and architecture diagram are included in this repository.
