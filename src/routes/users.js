const express = require('express');
const store = require('../store');
const { userFull } = require('../serializers');
const { requireAuth } = require('../middleware/auth');
const { ok, fail } = require('../utils/respond');
const { BASE_URL } = require('../utils/url');
const { now } = require('../utils/time');

const router = express.Router();

router.get('/me', requireAuth, (req, res) => {
  ok(res, '查询当前用户信息成功。', { user: userFull(req.user) });
});

router.put('/info', requireAuth, (req, res) => {
  const { nickname, sex, company, introduce, avatar } = req.body;
  const user = req.user;

  if (nickname !== undefined) user.nickname = nickname;
  if (sex !== undefined && sex !== '') user.sex = Number(sex);
  if (company !== undefined) user.company = company;
  if (introduce !== undefined) user.bio = introduce;
  if (avatar !== undefined) user.avatar = avatar.startsWith('/') ? `${BASE_URL}${avatar}` : avatar;
  user.updatedAt = now();

  return ok(res, '更新用户信息成功。', { user: userFull(user, true) });
});

router.put('/account', requireAuth, (req, res) => {
  const { email, username, currentPassword, password, passwordConfirmation } = req.body;
  const user = req.user;

  if (!currentPassword) return fail(res, 400, '当前密码不能为空。');
  if (user.password !== currentPassword) return fail(res, 400, '当前密码不正确。');

  if (password) {
    if (password !== passwordConfirmation) return fail(res, 400, '两次输入的密码不一致。');
    user.password = password;
  }
  if (email && email !== user.email) {
    if (store.findUserByEmail(email)) return fail(res, 409, '该邮箱已被注册。');
    user.email = email;
  }
  if (username && username !== user.username) {
    if (store.findUserByUsername(username)) return fail(res, 409, '该用户名已被占用。');
    user.username = username;
  }
  user.updatedAt = now();

  return ok(res, '更新账户信息成功。', { user: userFull(user, true) });
});

router.delete('/me', requireAuth, (req, res) => {
  store.deleteUser(req.user.id);
  ok(res, '注销账户成功。', {});
});

module.exports = router;
