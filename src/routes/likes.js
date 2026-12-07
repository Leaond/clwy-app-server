const express = require('express');
const store = require('../store');
const { likedCourseBrief } = require('../serializers');
const { requireAuth } = require('../middleware/auth');
const { ok, fail } = require('../utils/respond');
const { paginate } = require('../utils/pagination');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const courses = store.likedCourses(req.user.id).sort((a, b) => b.id - a.id);
  const { items, pagination } = paginate(courses, req.query);
  return ok(res, '查询点赞的课程成功。', { courses: items.map(likedCourseBrief), pagination });
});

router.post('/', requireAuth, (req, res) => {
  const { courseId } = req.body;
  if (!courseId) return fail(res, 400, 'courseId 不能为空。');

  const course = store.findCourse(courseId);
  if (!course) return fail(res, 404, '课程不存在。');

  const { likesCount } = store.toggleLike(req.user.id, course.id);
  return ok(res, '操作成功。', { likesCount });
});

module.exports = router;
