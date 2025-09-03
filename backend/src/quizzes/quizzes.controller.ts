import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { QuizzesService } from './quizzes.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('quizzes')
@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly service: QuizzesService) {}

  @Post() create(@Body() dto: CreateQuizDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiQuery({ name: 'q', required: false, type: String })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  list(
    @Query('q') q?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.service.list({ q, page: +page, limit: +limit });
  }

  @Get(':id') get(@Param('id') id: string) {
    return this.service.get(id);
  }

  @Delete(':id') remove(@Param('id') id: string) {
    return this.service.softDelete(id);
  }
}
