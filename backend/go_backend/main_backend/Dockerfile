# 바이너리를 빌드하는 장소
FROM golang:1.21-alpine AS builder

# apk를 업데이트 하고 git을 cache 없이 설치한다
RUN apk update && apk add --no-cache git && mkdir /bnvs/

# 작업 환경 설정
WORKDIR /bnvs

# 작업 파일 복사 
COPY ./go.mod ./go.sum ./

# go의 의존성 파일 다운로드
RUN go mod download

# 나머지 소스 코드 복사 
COPY . .
COPY .env.prod .env
RUN rm -rf .env.prod

# 바이너리 화 
RUN go build -o bnvs .

# 최종 이미지 단계
FROM alpine:latest

# 실행 장소 
WORKDIR /root/

# 바이너리 파일 복사 후 저장 
COPY --from=builder /bnvs/bnvs . 
COPY --from=builder /bnvs/.env .

# go 프로그램 실행
CMD ["./bnvs"]