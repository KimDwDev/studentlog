import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { AuthContentService } from 'src/auth';
import { ContentIdDto, CreateCategory, CreateContentDto, CreateMaterial, GetCategoryDto, GetContentDto, MainContentDto, MainTopicDto, SendMartialDto } from 'src/dtos';;

@Injectable()
export class ContentsService {
  private logger = new Logger(ContentsService.name)
  constructor(private auth:AuthContentService) {}
  

  // 메인 컨텐츠 불러오기
  async ContentGetMainContentFunc(dto : GetContentDto) : Promise<MainContentDto[]> {
    try {

      const dataDb = await this.auth.AuthContentGetContents(dto)

      if (dataDb && dataDb.length > 0) {
        const contentDatas : MainContentDto[] = []

        for (const data of dataDb) {

          let isAllowed : boolean = false

          for ( const contentData of contentDatas ) {

            if (data.chapter === contentData.chapter) {

              const newTopicDto = new MainTopicDto

              newTopicDto.topic = data.topic
              newTopicDto.topic_number = data.topic_number

              contentData.topics.push(newTopicDto)

              isAllowed = true

              continue
            }
          }
          
          if (!isAllowed) {
            const newContent = new MainContentDto

            newContent.chapter = data.chapter
            newContent.chapter_number = data.chapter_number
            newContent.content_id = data.content_id

            const newTopic = new MainTopicDto
            newTopic.topic = data.topic
            newTopic.topic_number = data.topic_number

            newContent.topics = [ newTopic ]

            contentDatas.push(newContent)
          } 
        }

        return contentDatas

      } else {
        throw new HttpException({
          message : "카테고리와 서브젝트 이름을 확인하세요",
          status : HttpStatus.BAD_REQUEST,
        }, HttpStatus.BAD_REQUEST, {
          cause : "시스템 오류: 해당 카테고리와 서브젝트 이름에 해당하는 데이터를 찾을 수 없습니다."
        })
      }

    } catch (err) {
      this.logger.log(err.cause)
      throw err
    }
    
  }

  // 카테고리 이름 저장
  async ContentCreateCategoryFunc(dto:CreateCategory) : Promise<object> {

    try {
      const check1 = await this.auth.AuthContentCheckCategory(dto)

      if (check1) {
        this.logger.log(check1)
      }
  
      const check2 = await this.auth.AuthContentCreateCategory(dto)
  
      if (check2) {
        this.logger.log(check2)
      }
  
      return { message : "카테고리 저장이 완료 되었습니다." }
    } catch(err) {
      this.logger.log(err.cause)
      throw err
    }
  } 

  // 컨텐츠 저장
  async ContentCreateContentFunc(dto:CreateContentDto) :Promise<object> {

    try {
      const subject = await this.auth.AuthContentCheckContent(dto)

      if (subject) {
        this.logger.log("데이터 검색 완료")
  
        const check2 = await this.auth.AuthContentCreateContent(dto, subject)
  
        this.logger.log(check2)
  
        return { message : "콘텐츠 데이터를 생성했습니다" }
      }
    } catch (err) {
      this.logger.log(err.cause)
      throw err
    }
  }

  // 파일 저장
  async ContentCreateOriginMartialFunc(dto : CreateMaterial) {
    try {
      const send_data : SendMartialDto = await this.auth.AuthContentCheckMartialData(dto)
      this.logger.log("콘텐트 아이디 확인 이상 무")

      if (send_data) {
        const file_type : string = this.auth.AuthContentCheckFileData(dto, send_data)
        this.logger.log("파일 확인 이상 무")
        const message = await this.auth.AuthContentCreateContentData(dto, send_data, file_type)

        return { message }
      }

    } catch (err) {
      this.logger.log(err.cause)
      throw err
    }
  }

  // 카테고리 데이터 가져오기 
  async GetCategoryFunc() :Promise<GetCategoryDto[]> {
    try {
      const category_data : GetCategoryDto[] = await this.auth.AuthGetCategorys() 

      if (category_data && category_data.length > 0) {
        this.logger.log("카테고리 데이터 가져오기 완료")
        return category_data
      }

    } catch (err) {
      this.logger.log(err.cause)
      throw err
    }
  }

  // 파일 데이터를 가져오는 함수
  async StartStudyFunc(dto :ContentIdDto) :Promise<string> {
    try {
    // 파일 PATH 가져오기 
    const startStudyDto = await this.auth.StartStudyGetPathDataService(dto)

    if (startStudyDto) {
      this.logger.log("파일 주소 가져왔습니다. ")
      const path = this.auth.StartStudyGetDataService(startStudyDto)
      return path
    }


    } catch (err) {
      this.logger.log(err.cause)
      throw err
    }

  }

}
