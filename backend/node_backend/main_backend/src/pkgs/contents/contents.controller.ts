import { Body, Controller, Get, Post, Res, UsePipes, ValidationPipe } from "@nestjs/common";
import { ContentsService } from "./contents.service";
import { ContentIdDto, CreateCategory, CreateContentDto, CreateMaterial, GetCategoryDto, GetContentDto, MainContentDto } from "src/dtos";
import { Response } from "express";

@Controller("content")
export class ContentsController {
  constructor(private readonly main : ContentsService) {}

  @UsePipes(new ValidationPipe({
    whitelist : true,
  }))
  @Post("get/main")
  async ContentController(@Body() dto:GetContentDto) : Promise<MainContentDto[]> {
    const contentDatas = await this.main.ContentGetMainContentFunc(dto)
    return contentDatas
  }

  @UsePipes(new ValidationPipe({
    whitelist : true
  }))
  @Post("create/category")
  async CreateCategory(@Body() dto:CreateCategory) : Promise<object> {
    return this.main.ContentCreateCategoryFunc(dto)
  } 

  @UsePipes(new ValidationPipe({
    whitelist : true
  }))
  @Post("create/contents")
  async CreateContents(@Body() dto:CreateContentDto) : Promise<object> {
    return this.main.ContentCreateContentFunc(dto)
  }

  @UsePipes(new ValidationPipe({
    whitelist : true
  }))
  @Post("create/martials")
  async CreateMartials(@Body() dto:CreateMaterial) :Promise<object> {
    return this.main.ContentCreateOriginMartialFunc(dto)
  }

  @Get("get/categorys")
  async GetCategorys() :Promise<GetCategoryDto[]> {
    return this.main.GetCategoryFunc()
  }

  @UsePipes(new ValidationPipe({
    whitelist : true
  }))
  @Post("start/study")
  async StartStudyContents(@Body() dto:ContentIdDto, @Res() res:Response) :Promise<object> {
    const path = await this.main.StartStudyFunc(dto)
    if (path) {
      const file_path_list = path.split("/")
      const fileName = encodeURIComponent(file_path_list[file_path_list.length - 1])
      res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`)
      res.download(path)
      return {message : "파일 전송 완료"}
    }
  }

}