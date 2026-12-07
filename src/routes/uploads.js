const express = require('express');
const path = require('path');
const multer = require('multer');
const { requireAuth } = require('../middleware/auth');
const { ok, fail } = require('../utils/respond');
const { BASE_URL } = require('../utils/url');

const IMAGE_DIR = path.join(__dirname, '..', '..', 'public', 'uploads', 'images');
const ALLOWED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.webp'];

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, IMAGE_DIR),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${Date.now()}-${Math.floor(Math.random() * 1e9)}${ext}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      const error = new Error('只支持上传 png、jpg、jpeg、gif、webp 格式的图片。');
      error.status = 400;
      return cb(error);
    }
    return cb(null, true);
  },
});

const router = express.Router();

router.post('/image', requireAuth, upload.single('file'), (req, res) => {
  if (!req.file) return fail(res, 400, '请选择要上传的图片。');

  const image = `/uploads/images/${req.file.filename}`;
  const url = `${BASE_URL}${image}`;
  return ok(res, '上传成功。', { image, url, imageURL: url });
});

module.exports = router;
