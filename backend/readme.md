# bnv_lite backend 모음 장소 

## 파일 설명 

1. go_backend: go를 이용한 백엔드 파일이 모여있는 폴더

2. node_backend: node를 이용한 백엔드 파일이 모여있는 폴더

## 데이터베이스 설명

1. postgresql: 자세한건 데이터 베이스 명세서를 봐야 한다. (보안문제)

## 배운점 
1. postgresql
-> 데이터 수정 방법
UPDATE "tableName" 
SET "column1" = '', "column2" = 0,
WHERE "column1" = "안녕";
2. gorm에서 데이터를 완전히 삭제하려면 
Unscoped()
3. postgresql에 접속하려면 
go get github.com/lib/pq -> 설치
dsn = "" 제작후 sql.Open("postgres", dsn)으로 접속 후 쿼리문 작성
4. Set<string>()을 이용하면 중복된 데이터를 찾는데 확인할 수 있다.
5. go에서 interface는 struct에 해동을 결정한다
6. go에서 리스트안에 값을 변경할때는 포인터를 꼭 정의해주어야 한다. 예시: (*dto)[i] 
7. sort 패키지를 이용해서 리스트를 정렬할 수 있다. ( 오름차순 or 내림차순 ) sort.Slice( data, func(a,b int) bool { return a < b  }) -> 인덱스 에서 return 된것만 반환되도록 정리 되었음
8. go build -o main .
-> 전체 파일을 main이라는 바이너리 파일로 만든다는 의미이다.

## 배운점 docker 
1. apk add --no-cache git 
-> git 프로그램을 깔게 해주는 docker 이다.
2. go mod download 
-> go mod tidy에 비해서 의존성 파일 그대로를 다운로드 받을 수 있다.
3. go에서는 go.mod, go.sum이 의존성 파일을 담당하고 이코드들을 main이라는 패키지 파일에서 처리한다
-> 의존성 파일만 카피해도 된다.
4. docker build -t (이름) .
-> 내가 지정한 이름으로 현재 위치에 Dockerfile을 build 한다는 의미이다.
5. docker login -u (유저이름) 
-> docker를 이용하기 위해서 로그인해야 함
6. docker run -d -p 8080:8080 --name (원하는 컨테이너 이름) (이미지 이름)
-> 이미지 이름을 원하는 컨테이너 이름으로 8080 포트에 지속적으로 연결함
7. docker에 모든 파일 정리 과정 
-> docker stop $(docker ps -aq)
: docker안에 모든 컨테이너 중지
-> docker rm $(docker ps -aq)
: docker 안에 모든 컨테이너 삭제
-> docker rmi $(docker images -aq)
: docker 안에 모든 이미지 삭제
-> docker volume rm $(docker volume ls -q)
: docker 안에 모든 볼륨 삭제
-> docker system prune -a
: docker system 안에 있는 데이터 삭제
-> docker volume prune 
: docker에 모든 volumne 삭제
8. npm i --only=production
-> 의존성 파일을 설치하는데 개발에 필요한건 하지 말라는 의미이다
9. sslmode=require
-> ssl모드를 켜서 의존성을 해결한다
10. prisma는 dist 파일과 함께 node_modules와 같이 쓰인다.
-> 새로운 장소에서 작동을 할때 사용된다
11. docker exec -it bnvl_node_container_test /bin/sh
-> docker 컨테이너 안에 데이터를 확인할 수 있다.
12. docker stop bnvl_node_container_test
->