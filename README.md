# Smart Bill Analyzer

Smart Bill Analyzer is a full-stack receipt analysis project with a Spring Boot backend and a React frontend.

## Project Structure

```text
smart-bill-analyzer-fullstack/
  backend/   Spring Boot API
  frontend/  React + Vite app
```

## Backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The frontend expects the backend at:

```text
http://localhost:8080
```

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## Features

- Register and login
- Upload bill images or PDFs
- Enter bill items manually
- Save bill records
- Compare bill items against online prices
- Paginated comparison results for long reports
