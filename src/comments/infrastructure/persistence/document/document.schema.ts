import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CommentDocument = HydratedDocument<CommentDocumentClass>;

@Schema()
export class ReplySubdoc {
  @Prop({ required: true }) author: string;
  @Prop({ required: true }) content: string;
  @Prop({ default: Date.now }) createdAt?: Date;
}

@Schema({ timestamps: true })
export class CommentDocumentClass {
  @Prop({ required: true }) postId: string;
  @Prop({ required: true }) author: string;
  @Prop({ required: true }) content: string;

  @Prop({ type: [ReplySubdoc], default: [] })
  replies: ReplySubdoc[];
}

export const CommentSchema = SchemaFactory.createForClass(CommentDocumentClass);
