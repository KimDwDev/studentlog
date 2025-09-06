import { HttpException, HttpStatus, Injectable, Logger, NestMiddleware, Scope } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NextFunction, Request, Response } from "express";


@Injectable({
  scope : Scope.REQUEST
})
export class CheckAdminPasswordMiddleware implements NestMiddleware {
  private logger = new Logger(CheckAdminPasswordMiddleware.name)
  constructor( private config:ConfigService ) {}

  use(req: Request, res: Response, next: NextFunction) {
    
    const body = req.body
    try {
      const admin_password = this.config.get<string>("ADMIN_PASSWORD_KEY")

      if (admin_password === "") {
        throw new HttpException({
          message : "관리자 비밀번호가 없습니다.",
          status : HttpStatus.INTERNAL_SERVER_ERROR
        }, HttpStatus.INTERNAL_SERVER_ERROR, {
          cause : "시스템 오류: 환경변수에 관리자 비밀번호를 설정하지 않았습니다"
        })
      }

      if (body["admin_password"] !== admin_password ) {
        throw new HttpException({
          message : "관리자 비밀번호가 틀림",
          status : HttpStatus.NOT_ACCEPTABLE
        }, HttpStatus.NOT_ACCEPTABLE, {
          cause : "시스템 오류: 관리자 비밀번호가 틀림"
        })
      }

      next()
    } catch(err) {
      this.logger.log(err.cause)
      next(err)
    }

  }
}