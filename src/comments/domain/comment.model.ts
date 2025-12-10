export class ReplyModel {
  constructor(
    public id: string,
    public author: string,
    public content: string,
    public createdAt: Date,
  ) {}
}

export class CommentModel {
  constructor(
    public id: string,
    public postId: string,
    public author: string,
    public content: string,
    public createdAt: Date,
    public replies: ReplyModel[] = [],
  ) {}
}
