import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateCommentDto {
  @IsString() @IsNotEmpty()
  postId!: string;

  @IsString() @IsNotEmpty()
  author!: string;

  @IsString() @IsNotEmpty()
  content!: string;

  @IsString() @IsOptional()
  parentCommentId?: string; // optional: allow creating reply inline
}
