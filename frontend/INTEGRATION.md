# Frontend ↔ Backend Integration Guide

This document explains how the DalaliMkononi frontend communicates with the backend.

## Architecture

```
┌──────────────────┐      fetch() + JSON      ┌──────────────────┐
│   React (Vite)   │  ──────────────────────► │ Express + pg     │
│   @/lib/api/*    │      Bearer <token>      │   PostgreSQL     │
└──────────────────┘                          └──────────────────┘
```

- **Frontend**: TanStack Start + React 19 + Tailwind v4
- **Backend**: Express.js + node-postgres (`pg`)
- **Protocol**: REST over HTTP, JWT Bearer token auth
- **Data format**: JSON

## How They Connect

### 1. API Base URL

Set in your frontend `.env`:

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

The frontend reads this from `src/lib/config.ts` which falls back to `http://localhost:3001/api`.

### 2. Authentication Flow

```
1. User clicks Login → POST /api/auth/login
2. Backend validates credentials, returns JWT token
3. Frontend stores token in localStorage or sessionStorage
4. Every subsequent request sends: Authorization: Bearer <token>
5. Backend verifies token in auth middleware
```

### 3. Data Mapping

Backend and frontend use slightly different field names. The mapping happens in `src/lib/app-context.tsx`:

| Backend         | Frontend             | Notes                                                                          |
| --------------- | -------------------- | ------------------------------------------------------------------------------ |
| `full_name`     | `fullName`           | camelCase conversion                                                           |
| `landlord_id`   | `landlordId`         | snake_case → camelCase                                                         |
| `is_verified`   | `verified`           | boolean                                                                        |
| `images[]`      | `image` + `images[]` | first image is main thumbnail                                                  |
| `category_slug` | `category`           | direct map                                                                     |
| `category_slug` | `type`               | derived: houses/apartments/villas → apartment, rooms → room, rest → commercial |

## API Client Files

| File                        | Purpose                                         |
| --------------------------- | ----------------------------------------------- |
| `src/lib/api/client.ts`     | Fetch wrapper with auth headers, error handling |
| `src/lib/api/auth.ts`       | Login, register, logout, getMe                  |
| `src/lib/api/properties.ts` | CRUD for properties, featured listings          |
| `src/lib/api/invoices.ts`   | Create, pay, list, delete invoices              |
| `src/lib/api/users.ts`      | Profile, landlords, user management             |
| `src/lib/api/categories.ts` | List categories, get category properties        |
| `src/lib/api/bookings.ts`   | Create, update, cancel bookings                 |

## Local Development Setup

### 1. Start the backend

```bash
cd DalaliMkononi_Backend
npm install
npm run db:migrate    # one-time: create tables
npm run dev           # starts on port 3001
```

### 2. Start the frontend

```bash
cd DalaliMkononi
npm install
cp .env.example .env    # edit VITE_API_BASE_URL if needed
npm run dev             # starts on port 3000 (or 8080)
```

### 3. Test the connection

Open browser → `http://localhost:3000` → try logging in with:

- **Tenant**: `asha@dalali.tz` / `tenant123`
- **Landlord**: `juma@dalali.tz` / `landlord123`
- **Admin**: `admin@dalali.tz` / `admin123`

## Common Issues

### "Failed to load data" or blank page

- Check backend is running: `curl http://localhost:3001/health`
- Check `VITE_API_BASE_URL` points to the correct backend URL
- Check browser DevTools → Network tab for 404/500 errors

### CORS errors

Make sure backend `.env` has your frontend origin:

```env
FRONTEND_URL=http://localhost:3000
CORS_ORIGINS=http://localhost:3000,http://localhost:8080
```

### JWT token not persisting

- Check browser DevTools → Application → Local Storage for `dm_auth_token`
- If empty, login again — the token is set on successful login
