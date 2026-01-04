import multer from "multer";
import { v4 as uuid } from "uuid";
import HttpException from "../shared/exception";

export default function extractFile(
  name: string,
  options: {
    mimeTypes: string[];
  },
) {
  return multer({
    storage: multer.diskStorage({
      destination: (_, _2, cb) => {
        cb(null, "/tmp/");
      },
      filename: (_, file, cb) => {
        cb(null, `${uuid()}.${file.originalname.split(".").pop()}`);
      },
    }),
    fileFilter: (_, file, cb) => {
      if (!options.mimeTypes.includes(file.mimetype)) {
        cb(new HttpException("Invalid file type", 400));
        return;
      }

      cb(null, true);
    },
  }).single(name);
}
