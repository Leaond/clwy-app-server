const express = require('express');
const store = require('../store');
const { ok } = require('../utils/respond');

const router = express.Router();

router.get('/', (req, res) => {
  ok(res, '查询系统信息成功。', { setting: store.settings });
});

module.exports = router;
