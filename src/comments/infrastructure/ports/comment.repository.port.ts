import { CommentModel, ReplyModel } from '../../domain/comment.model';

export abstract class CommentRepositoryPort {
  abstract findAll(): Promise<CommentModel[]>;

  abstract create(comment: CommentModel): Promise<CommentModel>;

  abstract findByPostId(postId: string): Promise<CommentModel[]>;

  abstract addReply(id: string, reply: ReplyModel): Promise<CommentModel>;
}
