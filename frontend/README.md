# Smart Bill Analyzer React Frontend

Fresh React frontend for the Spring Boot `bill-analyzer` backend.

## Run

Install dependencies once:

```powershell
npm install
```

Start the backend on `http://localhost:8080`, then run:

```powershell
npm run dev
```

Open:

```text
http://localhost:5173
```

If the backend uses a different URL:

```powershell
$env:VITE_BACKEND_URL="http://localhost:8081"; npm run dev
```

## Features

- Login and register with `/api/auth/login` and `/api/auth/register`
- Manual bill entry with `/api/bills/manual`
- Bill upload with `/api/bills/upload`
- Price comparison with `/api/compare/{billId}`
- Local storage token session
- Built-in proxy for `/api` requests to avoid browser CORS issues
