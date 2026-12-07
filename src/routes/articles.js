const express = require('express');
const store = require('../store');
const { articleBrief, articleDetail } = require('../serializers');
const { ok, fail } = require('../utils/respond');
const { paginate } = require('../utils/pagination');

const router = express.Router();

router.get('/', (req, res) => {
  const articles = [...store.articles].sort((a, b) => b.id - a.id);
  const { items, pagination } = paginate(articles, req.query);
  return ok(res, '查询文章列表成功。', { articles: items.map(articleBrief), pagination });
});

router.get('/:id', (req, res) => {
  const article = store.findArticle(req.params.id);
  if (!article) return fail(res, 404, '文章不存在。');

  return ok(res, '查询文章详情成功。', { article: articleDetail(article) });
});

module.exports = router;
