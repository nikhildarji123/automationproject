# System Architecture Mapping

## Client layer
- `frontend/` hosts React/Next.js client features.

## API layer
- `apps/api-gateway/` hosts auth middleware, rate limiting, request routing, logging, and edge concerns.

## Service layer
- `services/user-service/` auth + profiles
- `services/product-service/` products, catalog
- `services/workout-service/` plans + exercises
- `services/nutrition-service/` macros + diary
- `services/order-service/` cart + checkout
- `services/notification-service/` push + email alerts
- `services/recommendation-service/` AI recommendations
- `services/progress-analytics-service/` goals, streaks, stats
- `services/payment-service/` payment integration

## Platform components
- `infrastructure/redis/` cache layer
- `infrastructure/queue/` async event infrastructure
- `infrastructure/cron/` scheduled jobs
- `infrastructure/storage/` object/blob storage wiring
- `infrastructure/analytics/` warehouse/BI integration

## Data layer
- `data/postgres/` relational schema/migrations
- `data/mongodb/` document collections
- `data/elasticsearch/` search index settings
