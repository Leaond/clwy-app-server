# clwy-app-server

长乐未央 App 接口示例服务（Node.js + Express），实现 <https://clwy-app.apifox.cn/> 中的全部 19 个接口，响应数据取自该文档的示例。

## 启动

```bash
npm install
npm start        # http://localhost:3001
```

环境变量：

| 变量         | 默认值                       | 说明                                                                                                     |
| ------------ | ---------------------------- | -------------------------------------------------------------------------------------------------------- |
| `PORT`       | `3000`                       | 监听端口                                                                                                 |
| `BASE_URL`   | `http://localhost:3001`      | 响应中图片、视频地址的域名前缀。真机或 Android 模拟器联调时改成局域网地址，如 `http://192.168.1.10:3000` |
| `JWT_SECRET` | `clwy-app-server-dev-secret` | 签发 token 的密钥                                                                                        |

内置账号：`admin` / `123123`（邮箱 `admin@clwy.cn`）。

## 接口

| 方法   | 路径               | 鉴权 | 说明                                            |
| ------ | ------------------ | ---- | ----------------------------------------------- |
| GET    | `/`                | 否   | 首页：推荐课程、热门课程、入门课程              |
| GET    | `/categories`      | 否   | 分类列表                                        |
| GET    | `/categories/{id}` | 否   | 分类下的课程，`page`、`limit` 分页              |
| GET    | `/courses/{id}`    | 可选 | 课程详情，带 token 时返回 `liked`               |
| GET    | `/chapters/{id}`   | 否   | 章节详情                                        |
| GET    | `/articles`        | 否   | 通知列表，`page`、`limit` 分页                  |
| GET    | `/articles/{id}`   | 否   | 通知详情                                        |
| GET    | `/search`          | 否   | 按课程名搜索，`q`、`page`、`limit`              |
| GET    | `/settings`        | 否   | 系统信息                                        |
| POST   | `/auth/sign_up`    | 否   | 注册，201，返回 `data.token`                    |
| POST   | `/auth/sign_in`    | 否   | 登录，`login` 可为用户名或邮箱                  |
| GET    | `/users/me`        | 必需 | 当前登录用户                                    |
| PUT    | `/users/info`      | 必需 | 更新昵称、性别、公司、简介、头像                |
| PUT    | `/users/account`   | 必需 | 校验 `currentPassword` 后更新邮箱、用户名、密码 |
| DELETE | `/users/me`        | 必需 | 注销账户                                        |
| GET    | `/teachers/{id}`   | 否   | 教师详情                                        |
| GET    | `/likes`           | 必需 | 当前用户已赞课程                                |
| POST   | `/likes`           | 必需 | 点赞 / 取消赞，返回最新 `likesCount`            |
| POST   | `/uploads/image`   | 必需 | 上传图片，multipart 字段名 `file`               |

鉴权方式：`Authorization: Bearer <token>`，JWT（HS256，7 天有效期）。

浏览器直接访问 `/articles/{id}`、`/articles/{id}/info` 时返回带样式的 HTML 文章预览页（按 `Accept` 是否含 `text/html` 判断）；App 客户端及接口测试工具（`Accept` 为 `application/json`、`*/*` 或未设置）仍返回 JSON。

原始接口文档保存在 `docs/apifox/`。

## 数据

数据全部来自文档示例，保存在 `src/data/*.json`：

- 10 门课程、6 个分类、课程 2 的 10 个章节（含第 2 章正文）、100 条通知（id 100 为文档正文）、admin 用户、系统信息。
- admin 初始已赞课程 1、2，与文档中课程 2 的 `liked: true` 一致。

文档只有列表、没有详情示例的资源按文档字段结构补全：

- 课程 1、3~10 的 `content` 为占位文本。
- 章节 1、3~12 的正文为 `<p>标题</p>`，视频地址为 `/uploads/videos/{id}.mp4`。章节 11、12 属于课程 5（文档标注该课程有 2 章），标题为占位。
- 通知 1~99 的正文为 `<p>标题</p>`。
- 新注册用户头像默认为 `avatar-default.png`。

数据保存在内存中，重启后恢复初始状态。用户密码以明文保存，仅用于本地联调，不要用于生产环境。

## 与文档不一致之处

- 上传接口的 schema 写的是 `imageURL`，示例返回的是 `url`，两者都返回。
- 课程详情有两个示例，分别使用 `liked` 和 `userLiked`，这里使用 schema 声明的 `liked`。
- 注册接口的 schema 写的是 `data.user`，示例返回的是 `data.token`，这里返回 `token`。
- 文档未定义错误响应，这里统一为 `{"status": false, "message": "...", "data": {}}`，状态码使用 400 / 401 / 404 / 409。

## 静态资源

- 启动时为文档中出现的图片名生成占位 PNG（`public/uploads/images/`），访问不存在的 `/uploads/images/*` 也会返回占位图。
- 文档中的 `/uploads/videos/2.mp4` 没有真实文件，访问返回 404。
- 上传的图片保存在 `public/uploads/images/`。
