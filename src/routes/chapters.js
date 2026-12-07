const express = require('express');
const store = require('../store');
const { chapterDetail } = require('../serializers');
const { ok, fail } = require('../utils/respond');

const router = express.Router();

router.get('/:id', (req, res) => {
  const chapter = store.findChapter(req.params.id);
  if (!chapter) return fail(res, 404, '章节不存在。');

  return ok(res, '查询章节详情成功。', chapterDetail(chapter));
});

module.exports = router;
