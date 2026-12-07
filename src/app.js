const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const { fail } = require('./utils/respond');
const { placeholderImage, ensurePlaceholderImages } = require('./utils/placeholder');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
ensurePlaceholderImages(PUBLIC_DIR);

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/uploads', express.static(path.join(PUBLIC_DIR, 'uploads')));
app.get('/uploads/images/:filename', (req, res) => {
  res.type('png').send(placeholderImage(req.params.filename));
});

app.use('/', require('./routes/home'));
app.use('/categories', require('./routes/categories'));
app.use('/courses', require('./routes/courses'));
app.use('/chapters', require('./routes/chapters'));
app.use('/articles', require('./routes/articles'));
app.use('/search', require('./routes/search'));
app.use('/settings', require('./routes/settings'));
app.use('/auth', require('./routes/auth'));
app.use('/users', require('./routes/users'));
app.use('/teachers', require('./routes/teachers'));
app.use('/likes', require('./routes/likes'));
app.use('/uploads', require('./routes/uploads'));

app.use((req, res) => fail(res, 404, '接口不存在。'));

app.use((err, req, res, next) => {
  const status = err.status || (err instanceof multer.MulterError ? 400 : 500);
  return fail(res, status, status === 500 ? '服务器内部错误。' : err.message);
});

module.exports = app;
