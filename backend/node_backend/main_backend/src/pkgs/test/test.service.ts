import { Body, HttpException, HttpStatus, Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Request } from "express";


@Injectable()
export class TestService {
  private logger = new Logger
  constructor(private config : ConfigService) {}

  test1( body: Request ) : string  {
    this.logger.log("클라이언트에서 보낸 로그 수집중")
    this.logger.log(body)
    this.logger.log("수집 완료")
    return "첫번째 테스트 완료"
  }

  test2( body : Request ) : string {

    // 테스트 키 확인 
    const secretKey = body["secret_key"]
    try {
      if (secretKey !== this.config.get("NEST_TEST_KEY")) {
        throw new HttpException({
          error : "비밀키를 다시 확인해주세요",
          status : HttpStatus.BAD_REQUEST,
        }, HttpStatus.BAD_REQUEST, {
          cause : "시스템 오류: 비밀키 확인 필요",
        })
      }
    } catch (err) {
      this.logger.log(err.cause)
      throw err
    }

    delete body["secret_key"]
    this.logger.log("유저가 보낸 정보 확인")
    this.logger.log(body)
    this.logger.log("탐색 완료")
    
    return "I LOVE SH"
  }

}