# Site Analytics Tracking

Fast and lightweight freemium analytics platform. Search sites and view their analytics data with IP-based rate limiting (5 free views per user).

## Why It's Fast

- **Pure Fastify** - minimal overhead, maximum throughput
- **Clean DI architecture** - TSyringe for modular, testable services
- **In-memory Trie search** - instant site lookups
- **Redis for state** - distributed rate limiting and stats tracking
- **Simple design** - no unnecessary abstractions, just what's needed

## Stack

**Backend:** Fastify + TypeScript + TSyringe + Redis  
**Frontend:** React + Vite + Chart.js

## Quick Start

```bash
# Backend
cd api
cp .env.example .env.local
npm install
npm run dev

# Frontend
cd ui
npm install
npm run dev
```

## API

- `GET /api/search?term=<query>` - search sites
- `GET /api/analytics?site=<site>` - get analytics (5 requests per IP)
- `GET /api/stats` - usage statistics
- `POST /api/contact` - contact form

## Configuration

```env
CONTACTS_DOWNLOAD_KEY='your-secret-key'
ALLOWED_ANALYTICS_VIEWS=5
STATS_ENGINE="redis"  # or "file" for single-process mode
```
