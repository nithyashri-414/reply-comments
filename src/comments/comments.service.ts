import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

import { CommentRepositoryPort } from './infrastructure/ports/comment.repository.port';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ReplyCommentDto } from './dto/reply-comment.dto';
import { CommentModel, ReplyModel } from './domain/comment.model';

@Injectable()
export class CommentsService {
  constructor(private readonly commentRepo: CommentRepositoryPort) {}

  async getAll() {
    return this.commentRepo.findAll();
  }

  async getByPostId(postId: string) {
    return this.commentRepo.findByPostId(postId);
  }

  async create(dto: CreateCommentDto) {
    const comment = new CommentModel(
      crypto.randomUUID(),
      dto.postId,
      dto.author,
      dto.content,
      new Date(),
      [],
    );

    return this.commentRepo.create(comment);
  }

  async addReply(commentId: string, dto: ReplyCommentDto) {
    const reply = new ReplyModel(
      crypto.randomUUID(),
      dto.author,
      dto.content,
      new Date(),
    );

    return this.commentRepo.addReply(commentId, reply);
  }
}
