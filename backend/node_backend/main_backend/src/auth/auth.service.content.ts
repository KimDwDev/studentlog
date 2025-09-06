import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { PrismaService } from "./prisma/prisma.service";
import { ContentIdDto, CreateCategory, CreateContentDto, CreateMaterial, GetCategoryDto, GetContentDto, GetSubjectNameDto, SendMartialDto, StartStudyContent } from "src/dtos";
import { Content } from "@prisma/client";
import { ConfigService } from "@nestjs/config";
import * as  path from "path";
import * as fs from "fs"

@Injectable()
export class AuthContentService {
  constructor(private prisma: PrismaService, private config:ConfigService) {}

  async AuthContentGetContents(dto:GetContentDto) : Promise<Content[]> {
    try {

      const dataDb = await this.prisma.content.findMany({
        where : {
          category : dto.category,
          subject : dto.subject_name
        }, orderBy : [
          {chapter_number : "asc"},
          {topic_number : "asc"},
        ],
      })

      return dataDb

    } catch (err) {
      console.log(err)
      throw new HttpException({
        message : "데이터 베이스에서 과목, 카테고리에 해당하는 데이터를 찾는데 오류가 발생함",
        status : HttpStatus.INTERNAL_SERVER_ERROR
      }, HttpStatus.INTERNAL_SERVER_ERROR, {
        cause : "시스템 오류: 데이터 베이스에서 카테고리와 과목 이름에 해당하는 데이터를 찾는데 오류가 발생했습니다"
      })
    }
  }

  // 순서대로 중복성 체크 후 저장
  async AuthContentCheckCategory(dto:CreateCategory) : Promise<string> {
    try {

      const check_category_data = await this.prisma.category.findUnique({
        where : {
          category : dto.category,
        }
      })

      if (check_category_data) {
        throw new HttpException({
          message : "이미 존재하는 카테고리 입니다",
          status : HttpStatus.NOT_ACCEPTABLE,
        }, HttpStatus.NOT_ACCEPTABLE, {
          cause : "시스템 오류: 중복된 카테고리"
        } )
      }
      
      return "중복성 확인"

    } catch (err) {
      throw err
    }
  }

  async AuthContentCreateCategory(dto:CreateCategory) : Promise<string> {
    try {
      const response = await this.prisma.category.create({
        data : {
          category : dto.category,
        }
      })
      if (response) {
        return "저장 완료"
      }

    } catch(err) {
      throw new HttpException({
        message : "데이터를 저장하는데 오류가 발생함",
        status : HttpStatus.INTERNAL_SERVER_ERROR,
      }, HttpStatus.INTERNAL_SERVER_ERROR, {
        cause : `시스템 오류: ${err}`
      })
    }
  }

  // 순서대로 콘텐츠 확인 데이터 추출 
  async AuthContentCheckContent(dto:CreateContentDto) :Promise<string> {
    try {

      // 카테고리 이름 확인
      const check_category_name = await this.prisma.category.findUnique({
        where : {
          category_id : dto.category_id,
        }
      }) 

      if (!check_category_name) {
        throw new HttpException({
          message : "카테고리 아이디가 잘못되었음",
          status : HttpStatus.BAD_REQUEST,
        }, HttpStatus.BAD_REQUEST, {
          cause : "시스템 오류: 카테고리 아이디를 다시 확인해주세요"
        })
      }

      // 챕터와 토픽이 동시에 겹치는지 확인 
      const check_chapter_topic_name = await this.prisma.content.findFirst({
        where : {
          category : check_category_name.category,
          subject : dto.subject,
          chapter : dto.chapter,
          topic : dto.topic,
        }
      })

      if (check_chapter_topic_name) {
        throw new HttpException({
          message : "과목과 챕터의 토픽이름에 중복된 데이터 입니다.",
          status : HttpStatus.BAD_REQUEST,
        }, HttpStatus.BAD_REQUEST, {
          cause : "시스템 오류: 중복된 토픽 이름",
        })
      }

      // 과목의 챕터와 토픽 번호가 중복된지 확인
      const check_subject_chapter_topic_number = await this.prisma.content.findFirst({
        where : {
          subject : dto.subject,
          chapter_number : dto.chapter_number,
          topic_number : dto.topic_number,
        }
      })

      if (check_subject_chapter_topic_number) {
        throw new HttpException({
          message : "이미 존재하는 과목의 토픽 번호입니다.",
          status : HttpStatus.BAD_REQUEST,
        }, HttpStatus.BAD_REQUEST, {
          cause : "시스템 오류: 이미 중복된 토픽 번호",
        })
      }

      return check_category_name.category
    } catch (err) {
      throw err
    }
  }

  async AuthContentCreateContent(dto:CreateContentDto, category : string) : Promise<string> {
    try {
      const contents = await this.prisma.content.create({
        data : {
          category_id : dto.category_id,
          category,
          subject : dto.subject,
          chapter : dto.chapter,
          topic : dto.topic,
          content : dto.content,
          chapter_number : dto.chapter_number,
          topic_number : dto.topic_number,
          file_path : dto.file_path
        }
      })

      if (contents) {
        return "컨텐츠 생성 완료"
      }

    } catch (err) {
      throw new HttpException({
        message : "데이터를 저장하는데 오류가 발생했습니다.",
        status : HttpStatus.INTERNAL_SERVER_ERROR
      }, HttpStatus.INTERNAL_SERVER_ERROR, {
        cause : `시스템 오류: ${err}`
      })
    }
  }

  // 순서대로 데이터 체크 후 파일 저장
  async AuthContentCheckMartialData(dto : CreateMaterial) :Promise<SendMartialDto> {
    try {
      const check_contents = await this.prisma.content.findUnique({
        where : {
          content_id : dto.content_id,
        }
      })

      if (!check_contents) {
        throw new HttpException({
          message : "콘텐츠 아이디를 다시 확인하세요",
          status : HttpStatus.BAD_REQUEST,
        }, HttpStatus.BAD_REQUEST, {
          cause : "시스템 오류: 콘텐츠 아이디가 존재 하지 않음"
        })
      } else {

        const check_file_path = await this.prisma.originMaterial.findFirst({
          where : {
            content_id : dto.content_id,
            file_path : dto.file_path,
          }
        })

        if (check_file_path) {
          throw new HttpException({
            message : "한 토픽에는 중복된 이름을 설정할 수 없습니다.",
            status : HttpStatus.BAD_REQUEST,
          }, HttpStatus.BAD_REQUEST, {
            cause : "시스템 오류: 중복된 파일 이름"
          })
        }

        const sendMartialData = new SendMartialDto
        sendMartialData.category_id = check_contents.category_id
        sendMartialData.topic_name = check_contents.topic

        return sendMartialData
      }
    } catch (err) {
      throw err
    }
  }

  AuthContentCheckFileData( dto:CreateMaterial, send_dto : SendMartialDto ) : string {
  
    try {
      const admin_file_server = this.config.get("ADMIN_FILE_SERVER")
      const teacher_file_server = this.config.get("TEACHER_FILE_SERVER")

      const check_admin_file_server_name = path.join(admin_file_server, dto.content_id, dto.file_path)
      const check_teacher_file_server_name = path.join(teacher_file_server, send_dto.category_id, dto.content_id, dto.file_path)

      // 파일 주소 확인
      const isAdminFileExists = fs.existsSync(check_admin_file_server_name)
      const isTeacherFileExists = fs.existsSync(check_teacher_file_server_name)

      if (!isAdminFileExists || !isTeacherFileExists) {
        throw new HttpException({
          message : "파일의 이름을 다시확인하세요",
          status : HttpStatus.BAD_REQUEST,
        }, HttpStatus.BAD_REQUEST, {  
          cause : "시스템 오류: 존재하지 않는 파일"
        })
      }

      const fileTypeList = dto.file_path.split(".")
      const fileType = fileTypeList[fileTypeList.length-1]
      
      return fileType
    } catch (err) {
      throw err
    }
  }

  async AuthContentCreateContentData(dto : CreateMaterial, send_dto : SendMartialDto, file_type : string) : Promise<string> {
    try {
      const origin_martial_data = await this.prisma.originMaterial.create({
        data : {
          category_id : send_dto.category_id,
          content_id : dto.content_id,
          file_path : dto.file_path,
          file_type : file_type,
          material_title : dto.material_title,
          topic_name : send_dto.topic_name,
          access_level : dto.access_level
        }
      })

      if (origin_martial_data) {
        return "저장 완료"
      }

    } catch (err) {
      throw new HttpException({
        message : "데이터를 저장하는데 오류가 발생했습니다",
        status : HttpStatus.INTERNAL_SERVER_ERROR,
      }, HttpStatus.INTERNAL_SERVER_ERROR, {
        cause : `시스템 오류: ${err}`
      } )
    }
  }

  // 전체 카테고리를 가져오는 로직
  async AuthGetCategorys() : Promise<GetCategoryDto[]> {
    try {

      const categorys = await this.prisma.category.findMany({
        orderBy : {
          created_at : "asc"
        }
      })

      if (categorys && categorys.length > 0) {
        const want_category_datas: GetCategoryDto[] = await Promise.all(
          categorys.map(async (data) => {
            const subject = await this.prisma.content.findMany({
              where : {
                category_id : data.category_id
              },
            })
            
            const dto = new GetCategoryDto();
            dto.category_id = data.category_id;
            dto.category = data.category;
  
            if (subject && subject.length > 0) {
              const subjectSets = new Set<string>()

              dto.subjects = subject.map((d) => { return d.subject }).filter((sname) => {
                if (!subjectSets.has(sname)) {
                  subjectSets.add(sname)
                  return true
                } else {
                  return false
                }
              }).map((uData) => {
                const subjectData = new GetSubjectNameDto
                subjectData.subject_name = uData
                return subjectData
              })


            } else {
              dto.subjects = [];
            }
  
            return dto;
          })
        );
  
        return want_category_datas;
      }


    } catch (err) {
      throw new HttpException({
        message : "데이터 베이스에서 카테고리 테이블을 찾는데 오류가 발생했습니다",
        status : HttpStatus.INTERNAL_SERVER_ERROR,
      }, HttpStatus.INTERNAL_SERVER_ERROR, {
        cause : `시스템 오류: ${err}`
      })
    }
  }

  // 파일의 주소를 가져오는 함수
  async StartStudyGetPathDataService(dto : ContentIdDto) :Promise<StartStudyContent> {
    try {
      const contents = await this.prisma.content.findUnique({
        where : {
          content_id : dto.content_id,
        }
      })

      if (contents) {
        const startStudyData = new StartStudyContent
        startStudyData.category = contents.category
        startStudyData.subject = contents.subject
        startStudyData.file_path = contents.file_path
        return startStudyData

      } else {
        throw new HttpException({
          message : "클라이언트에서 보낸 콘텐츠 아이디를 확인하세요",
          status : HttpStatus.BAD_REQUEST,
        },HttpStatus.BAD_REQUEST, {
          cause : "시스템 오류: 콘텐츠 아이디에 해당하는 데이터 찾을수없음"
        })
      }

    } catch(err) {
      throw err
    }
  }

  // 데이터의 주소 가져오는 함수
  StartStudyGetDataService(startStudyDto : StartStudyContent) : string {
    const file_server = this.config.get("FILE_SERVER")
    const origin_study_data_server = this.config.get("ORIGIN_STUDY_DATA_SERVER")
    const study_path =  path.join(file_server, origin_study_data_server, startStudyDto.category, startStudyDto.subject, startStudyDto.file_path)

    return study_path
  }
  
}