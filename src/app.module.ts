import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => {
        const uri =
          config.get<string>('MONGO_URI') ??
          process.env.MONGO_URI ??
          'mongodb://127.0.0.1:27017/commentsdb';
        console.log('DEBUG: Using MONGO_URI =', uri);
        return { uri };
      },
      inject: [ConfigService],
    }),

    CommentsModule,
  ],
})
export class AppModule {}
