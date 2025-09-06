# Stage 1: Build 단계
FROM node:20.10-alpine AS builder

# 기본 설정 업데이트 및 git 설치
RUN apk update && apk add --no-cache git

# 작업 디렉토리 생성
WORKDIR /bnvs

# 패키지 파일 복사
COPY package*.json ./

# 의존성 설치 (모든 의존성 설치, including devDependencies)
RUN npm install

# 전체 소스 코드 복사
COPY . .
COPY .env.prod .env
RUN rm -rf .env.prod

# NestJS 애플리케이션 빌드
RUN npx prisma generate
RUN npm run build

# Stage 2: 런타임 단계
FROM node:20.10-alpine

# 기본 설정 업데이트 및 CA 인증서 설치
RUN apk update && apk add --no-cache ca-certificates

# 작업 디렉토리 생성
WORKDIR /bnvs

# 패키지 파일 복사
COPY package*.json ./

# 의존성 설치 (프로덕션 의존성만)
RUN npm install --only=production

# 빌드된 애플리케이션 파일 복사
COPY --from=builder /bnvs/dist ./dist
COPY --from=builder /bnvs/prisma ./prisma
COPY --from=builder /bnvs/.env .env

# 파일 정리
RUN npx prisma generate
RUN npx prisma migrate deploy

# 파일 잘 정리 
RUN mkdir -p /home/naxtto/bnvs/bnv_lite/file_server/study_datas/origin
COPY ./file_server/studydatas/origin/. /home/naxtto/bnvs/bnv_lite/file_server/study_datas/origin/.

# 비루트 사용자 생성 및 전환 (보안 강화)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# 파일 권한 변경
RUN chown -R appuser:appgroup /bnvs/node_modules

USER appuser

# 애플리케이션 실행
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main"]
