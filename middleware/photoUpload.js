import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import ApiError from '../helpers/ApiError.js';

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);

const uploadDir = path.resolve(path.join(__dirname, '../../temp'));

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const onlyImages = (req, file, cb) => {
  const allowedExt = /jpeg|jpg|png|webp|gif/;
  const isValid = allowedExt.test(path.extname(file.originalname).toLowerCase());
  if (isValid) {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'Дозволені лише зображення (jpeg, jpg, png, webp, gif)'));
  }
};

const photoUpload = multer({
  storage,
  fileFilter: onlyImages,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default photoUpload;
