# Minian de Ort - Backend

Node.js Express backend for the Minian de Ort platform.

## Installation

```bash
npm install
```

## Setup

1. Create a `.env` file in the backend directory:

```env
DB_DIALECT=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=minian_ort_dev
DB_USER=postgres
DB_PASSWORD=postgres
DB_ENCRYPT=false
# DB_INSTANCE=SQLEXPRESS
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
NODE_ENV=development
HEBCAL_API_URL=https://www.hebcal.com/hebcal
```

> Para SQL Server, cambia `DB_DIALECT=mssql` y usa el puerto `1433`.

2. Initialize the database:

```bash
npm run migrate
npm run seed
```

## Development

```bash
npm run dev
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run migrate` - Run database migrations
- `npm run migrate:undo` - Undo all migrations
- `npm run seed` - Run database seeds
- `npm run seed:undo` - Undo all seeds

## API Endpoints

### Authentication

- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin (requires token)
- `POST /api/auth/admin` - Create new admin (requires token)

### Banners (Public & Admin)

- `GET /api/banners` - Get all active banners
- `GET /api/banners/:id` - Get banner by ID
- `POST /api/banners` - Create banner (admin)
- `PUT /api/banners/:id` - Update banner (admin)
- `DELETE /api/banners/:id` - Delete banner (admin)

### Videos/Reels

- `GET /api/videos` - Get all active videos
- `GET /api/videos/:id` - Get video by ID
- `POST /api/videos` - Create video (admin)
- `PUT /api/videos/:id` - Update video (admin)
- `DELETE /api/videos/:id` - Delete video (admin)

### News/Content

- `GET /api/news` - Get all news
- `GET /api/news/featured` - Get featured news
- `GET /api/news/:id` - Get news by ID
- `POST /api/news` - Create news (admin)
- `PUT /api/news/:id` - Update news (admin)
- `DELETE /api/news/:id` - Delete news (admin)

### Hebcal Calendar

- `GET /api/hebcal/calendar` - Get Hebrew calendar events
- `GET /api/hebcal/config` - Get Hebcal configuration
- `PUT /api/hebcal/config` - Update Hebcal configuration (admin)

## Database Models

- **Admin** - Administrator users
- **Banner** - Hero banners/images
- **Video** - Videos and reels
- **News** - News and content articles
- **HebcalConfig** - Hebcal API configuration with caching

## Authentication

All admin routes require a JWT token in the `Authorization` header:

```
Authorization: Bearer <token>
```

Tokens are obtained by logging in with email and password at `/api/auth/login`.

Default admin credentials:
- Email: `admin@minianort.com`
- Password: `Admin@123456`
