const express = require('express');
const store = require('../store');
const { courseBrief } = require('../serializers');
const { ok, fail } = require('../utils/respond');
const { paginate } = require('../utils/pagination');

const router = express.Router();

router.get('/', (req, res) => {
  ok(res, '查询分类成功。', { categories: store.categories });
});

router.get('/:id', (req, res) => {
  const category = store.findCategory(req.params.id);
  if (!category) return fail(res, 404, '分类不存在。');

  const courses = store.courses
    .filter((course) => course.categoryId === category.id)
    .sort((a, b) => b.id - a.id);
  const { items, pagination } = paginate(courses, req.query);
  return ok(res, '查询课程列表成功。', { courses: items.map(courseBrief), pagination });
});

module.exports = router;
