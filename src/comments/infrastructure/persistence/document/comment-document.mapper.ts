import { CommentModel, ReplyModel } from '../../../domain/comment.model';

export class CommentDocumentMapper {
  static toDomain(doc: any): CommentModel {
    const replies = (doc.replies || []).map(
      (r: any) =>
        new ReplyModel(
          r._id?.toString(),
          r.author,
          r.content,
          r.createdAt,
        ),
    );

    return new CommentModel(
      doc._id?.toString(),
      doc.postId,
      doc.author,
      doc.content,
      doc.createdAt,
      replies,
    );
  }

  static toPersistence(domain: CommentModel): any {
    return {
      postId: domain.postId,
      author: domain.author,
      content: domain.content,
      createdAt: domain.createdAt,
      replies: domain.replies,
    };
  }
}
