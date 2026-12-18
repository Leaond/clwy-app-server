const express = require("express");
const store = require("../store");
const { articleBrief, articleDetail } = require("../serializers");
const { ok, fail } = require("../utils/respond");
const { paginate } = require("../utils/pagination");

const router = express.Router();

router.get("/", (req, res) => {
  const articles = [...store.articles].sort((a, b) => b.id - a.id);
  const { items, pagination } = paginate(articles, req.query);
  return ok(res, "查询文章列表成功。", {
    articles: items.map(articleBrief),
    pagination,
  });
});

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const previewPage = (article) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(article.title)}</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 24px 16px;
    background: #f5f6f8;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
    color: #333;
  }
  .article {
    max-width: 720px;
    margin: 0 auto;
    padding: 24px 20px 32px;
    background: #fff;
    border-radius: 8px;
  }
  .article-title {
    margin: 0 0 8px;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.4;
    color: #222;
  }
  .article-time {
    margin: 0 0 20px;
    font-size: 13px;
    color: #999;
  }
  .article-content {
    font-size: 15px;
    line-height: 1.8;
    word-break: break-word;
  }
  .article-content p { margin: 0 0 14px; }
  .article-content h2,
  .article-content h3 {
    margin: 22px 0 10px;
    font-weight: 700;
    line-height: 1.4;
    color: #222;
  }
  .article-content h2 { font-size: 20px; }
  .article-content h3 { font-size: 17px; }
  .article-content strong { font-weight: 700; color: #222; }
  .article-content img { display: block; max-width: 100%; height: auto; margin: 12px auto; border-radius: 6px; }
  .article-content ul { margin: 0 0 14px; padding-left: 22px; }
  .article-content li { margin-bottom: 6px; }
</style>
</head>
<body>
<article class="article">
  <h1 class="article-title">${escapeHtml(article.title)}</h1>
  <p class="article-time">${escapeHtml(article.createdAt)}</p>
  <div class="article-content">${article.content}</div>
</article>
</body>
</html>`;

const notFoundPage = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>文章不存在</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif; color: #666; text-align: center; padding-top: 80px;">
  <p>文章不存在。</p>
</body>
</html>`;

const detail = (req, res) => {
  // 浏览器地址栏访问时 Accept 含 text/html 而不含 application/json，返回 HTML 预览页；
  // App 客户端（Accept 为 application/json、*/* 或未设置）仍返回 JSON。
  const wantsHtml = req.accepts(["json", "html"]) === "html";
  const article = store.findArticle(req.params.id);

  if (!article) {
    if (wantsHtml) return res.status(404).type("html").send(notFoundPage);
    return fail(res, 404, "文章不存在。");
  }

  if (wantsHtml) return res.type("html").send(previewPage(article));
  return ok(res, "查询文章详情成功。", { article: articleDetail(article) });
};

router.get("/:id", detail);
router.get("/:id/info", detail);

module.exports = router;
