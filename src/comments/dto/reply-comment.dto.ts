import { IsString, IsNotEmpty } from 'class-validator';

export class ReplyCommentDto {
  @IsString()
  @IsNotEmpty()
  author!: string;

  @IsString()
  @IsNotEmpty()
  content!: string;
}
