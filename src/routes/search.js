const express = require('express');
const store = require('../store');
const { courseBrief } = require('../serializers');
const { ok } = require('../utils/respond');
const { paginate } = require('../utils/pagination');

const router = express.Router();

router.get('/', (req, res) => {
  const keyword = String(req.query.q || '').trim().toLowerCase();
  const courses = store.courses
    .filter((course) => !keyword || course.name.toLowerCase().includes(keyword))
    .sort((a, b) => b.id - a.id);
  const { items, pagination } = paginate(courses, req.query);
  return ok(res, '查询课程列表成功。', { courses: items.map(courseBrief), pagination });
});

module.exports = router;
