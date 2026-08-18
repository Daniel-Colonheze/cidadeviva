import { BadRequestException } from '@nestjs/common';
import { diskStorage } from 'multer';
import { extname } from 'node:path';
import { randomUUID } from 'node:crypto';

export const multerConfig = {
  storage: diskStorage({
    destination: './uploads',
    filename: (req, file, callback) => {
      const uniqueName = `${randomUUID()}${extname(file.originalname)}`;
      callback(null, uniqueName);
    },
  }),
  fileFilter: (req: any, file: Express.Multer.File, callback: any) => {
    const allowedTypes = /jpg|jpeg|png|webp/;
    const isValidType = allowedTypes.test(
      extname(file.originalname).toLowerCase(),
    );

    if (!isValidType) {
      return callback(
        new BadRequestException(
          'Apenas imagens (jpg, jpeg, png, webp) são permitidas',
        ),
        false,
      );
    }
    callback(null, true);
  },
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB
  },
};
