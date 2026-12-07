const express = require('express');
const store = require('../store');
const { sign } = require('../middleware/auth');
const { ok, fail } = require('../utils/respond');

const router = express.Router();

router.post('/sign_up', (req, res) => {
  const { email, username, nickname, password } = req.body;
  if (!email || !username || !nickname || !password) {
    return fail(res, 400, '邮箱、用户名、昵称和密码不能为空。');
  }
  if (store.findUserByEmail(email)) return fail(res, 409, '该邮箱已被注册。');
  if (store.findUserByUsername(username)) return fail(res, 409, '该用户名已被占用。');

  const user = store.createUser({ email, username, nickname, password });
  return ok(res, '创建用户成功。', { token: sign(user.id) }, 201);
});

router.post('/sign_in', (req, res) => {
  const { login, password } = req.body;
  if (!login || !password) return fail(res, 400, '用户名和密码不能为空。');

  const user = store.findUserByLogin(login);
  if (!user || user.password !== password) return fail(res, 401, '用户名或密码错误。');

  return ok(res, '登录成功。', { token: sign(user.id) });
});

module.exports = router;
