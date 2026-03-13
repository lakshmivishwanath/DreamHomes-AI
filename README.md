# Real Estate Frontend + Django API

This project uses:
- React + Vite for the frontend
- Django REST API for backend endpoints

## API routes

Django serves API under `/api/`:
- `GET /api/properties/`
- `POST /api/predict/`

Frontend Axios is configured with `baseURL: '/api'`.

## Development (two servers)

1. Start Django:
```bash
cd "backend"
python manage.py runserver 8000
```

2. In another terminal, start Vite:
```bash
npm run dev
```

Vite proxies `/api` to `http://127.0.0.1:8000`.

## One server (Django serves frontend + API)

1. Build frontend:
```bash
npm run build
```

2. Run only Django:
```bash
cd "backend"
python manage.py runserver 8000
```

Open:
- App: `http://127.0.0.1:8000`
- API: `http://127.0.0.1:8000/api/...`

## Combined dev script

From project root:
```bash
npm run start
```

This runs Django and Vite together for local development.

