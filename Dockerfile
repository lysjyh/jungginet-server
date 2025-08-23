# ---- Build stage ----
FROM node:20-alpine AS build
WORKDIR /app
# 패키지 설치 (락파일이 있으면 우선)
COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./ 2>/dev/null || true
RUN npm ci || npm i
# 소스 복사 후 빌드
COPY . .
RUN npm run build

# ---- Run stage ----
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
# 런타임에 필요한 파일만 복사
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
# start.sh 스크립트 포함 & 실행권한
COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh
EXPOSE 3000
# ✅ 컨테이너 시작 시: 마이그레이션 → 서버 실행
CMD ["sh", "/app/start.sh"]
