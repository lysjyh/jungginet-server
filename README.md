# jungginet-server

NestJS + TypeORM + PostgreSQL + JWT/RBAC + 감사로그(Audit) 기본 뼈대

## Quick Start
```bash
npm i
cp .env.example .env
# (원한다면) 로컬 Postgres 도커 실행
npm run db:up
# 마이그레이션
npm run migration:run
# 개발 서버
npm run start:dev
```

## Smoke Test
- GET /equipments
- POST /requests
- POST /items/:id/actions/accept|assign|cancel
```

