import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ReplyCommentDto } from './dto/reply-comment.dto';

@Controller('comments')
export class CommentsController {
  constructor(private readonly service: CommentsService) {}

  @Get()
  getAll() {
    return this.service.getAll();
  }

  @Get(':postId')
  getByPostId(@Param('postId') postId: string) {
    return this.service.getByPostId(postId);
  }

  @Post()
  create(@Body() dto: CreateCommentDto) {
    return this.service.create(dto);
  }

  @Post(':id/reply')
  reply(@Param('id') id: string, @Body() dto: ReplyCommentDto) {
    return this.service.addReply(id, dto);
  }
}
