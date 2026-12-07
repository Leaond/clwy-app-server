const express = require('express');
const store = require('../store');
const { courseBrief } = require('../serializers');
const { ok } = require('../utils/respond');

const router = express.Router();

const byIdDesc = (a, b) => b.id - a.id;

router.get('/', (req, res) => {
  ok(res, '查询首页数据成功。', {
    recommendedCourses: store.courses
      .filter((course) => course.recommended)
      .sort(byIdDesc)
      .slice(0, 5)
      .map(courseBrief),
    likesCourses: [...store.courses]
      .sort((a, b) => b.likesCount - a.likesCount || b.id - a.id)
      .slice(0, 10)
      .map(courseBrief),
    introductoryCourses: store.courses
      .filter((course) => course.introductory)
      .sort(byIdDesc)
      .map(courseBrief),
  });
});

module.exports = router;
