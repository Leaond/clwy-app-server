const express = require('express');
const store = require('../store');
const { teacher } = require('../serializers');
const { ok, fail } = require('../utils/respond');

const router = express.Router();

router.get('/:id', (req, res) => {
  const user = store.findUser(req.params.id);
  if (!user || user.role < 100) return fail(res, 404, '教师不存在。');

  return ok(res, '查询当前用户信息成功。', { user: teacher(user) });
});

module.exports = router;
