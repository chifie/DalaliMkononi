# DalaliMkononi

Monorepo for the DalaliMkononi platform. Two apps live side by side in one repository.

```
DalaliMkononi/
├── frontend/   # Web app (React + Vite + TypeScript + Tailwind)
└── backend/    # API and database (Supabase/Postgres, Node scripts)
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

See `frontend/README.md` for details.

## Backend

```bash
cd backend
npm install
```

See `backend/README.md` and `backend/SETUP.md` for database setup.

## History

This repository combines two earlier repositories:

- `DalaliMkononi` (frontend) — history stays on the root branch, files now in `frontend/`.
- `DalaliMkononi_Backend` (backend) — history merged under `backend/`.
