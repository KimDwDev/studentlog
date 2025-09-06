import { Body, Controller, Get, Post, Res } from "@nestjs/common";
import { TestService } from "./test.service";
import { Request, Response } from "express";

@Controller("test")
export class TestController {
  constructor(private readonly main : TestService) {}

  @Get("")
  test1(@Body() body : Request) : string {
    return this.main.test1(body)
  }

  @Post("")
  test2(@Body() body : Request, @Res({passthrough : true}) res: Response) : string {
    const clear_message = this.main.test2(body)
    res.cookie("DW_DEV_TEST_MES", clear_message, {
      httpOnly : true,
    })
    return "완료"
  }

}