import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CommentRepositoryPort } from '../../ports/comment.repository.port';
import { CommentModel } from '../../../domain/comment.model';
import { CommentDocumentClass, CommentDocument } from './document.schema';
import { CommentDocumentMapper } from './comment-document.mapper';

@Injectable()
export class CommentDocumentRepository implements CommentRepositoryPort {
  constructor(
    @InjectModel(CommentDocumentClass.name)
    private readonly model: Model<CommentDocument>,
  ) {}

  async create(comment: any): Promise<CommentModel> {
    const payload = CommentDocumentMapper.toPersistence(comment);
    const created = await this.model.create(payload);
    return CommentDocumentMapper.toDomain(created);
  }

  async findAll(): Promise<CommentModel[]> {
    const docs = await this.model.find().sort({ createdAt: -1 }).exec();
    return docs.map((d) => CommentDocumentMapper.toDomain(d));
  }

  async findByPostId(postId: string): Promise<CommentModel[]> {
    const docs = await this.model.find({ postId }).sort({ createdAt: -1 }).exec();
    return docs.map((d) => CommentDocumentMapper.toDomain(d));
  }

  async addReply(commentId: string, reply: any): Promise<CommentModel> {
    const replyDoc = reply;

    const updated = await this.model.findByIdAndUpdate(
      commentId,
      { $push: { replies: replyDoc } },
      { new: true },
    ).exec();

    if (!updated) throw new NotFoundException('Comment not found');

    return CommentDocumentMapper.toDomain(updated);
  }
}
