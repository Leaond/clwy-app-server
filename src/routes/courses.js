const express = require('express');
const store = require('../store');
const { courseDetail } = require('../serializers');
const { optionalAuth } = require('../middleware/auth');
const { ok, fail } = require('../utils/respond');

const router = express.Router();

router.get('/:id', optionalAuth, (req, res) => {
  const course = store.findCourse(req.params.id);
  if (!course) return fail(res, 404, '课程不存在。');

  const liked = req.user ? store.isLiked(req.user.id, course.id) : false;
  return ok(res, '查询课程详情成功。', courseDetail(course, liked));
});

module.exports = router;
