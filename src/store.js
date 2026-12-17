const categories = require("./data/categories.json");
const courses = require("./data/courses.json");
const chapters = require("./data/chapters.json");
const articles = require("./data/articles.json");
const users = require("./data/users.json");
const settings = require("./data/settings.json");
const { now } = require("./utils/time");

const DEFAULT_AVATAR =
  "http://localhost:3001/uploads/images/avatar-default.png";

// userId -> Set(courseId)，初始数据来自文档：课程详情示例中 admin 已赞课程 2
const likes = new Map([[1, new Set([1, 2])]]);

function findCategory(id) {
  return categories.find((item) => item.id === Number(id));
}

function findCourse(id) {
  return courses.find((item) => item.id === Number(id));
}

function findChapter(id) {
  return chapters.find((item) => item.id === Number(id));
}

function findArticle(id) {
  return articles.find((item) => item.id === Number(id));
}

function findUser(id) {
  return users.find((item) => item.id === Number(id));
}

function findUserByLogin(login) {
  const key = String(login).toLowerCase();
  return users.find(
    (item) =>
      item.username.toLowerCase() === key || item.email.toLowerCase() === key,
  );
}

function findUserByEmail(email) {
  const key = String(email).toLowerCase();
  return users.find((item) => item.email.toLowerCase() === key);
}

function findUserByUsername(username) {
  const key = String(username).toLowerCase();
  return users.find((item) => item.username.toLowerCase() === key);
}

function chaptersOfCourse(courseId) {
  return chapters
    .filter((item) => item.courseId === Number(courseId))
    .sort((a, b) => a.rank - b.rank);
}

function isLiked(userId, courseId) {
  const set = likes.get(userId);
  return set ? set.has(Number(courseId)) : false;
}

function likedCourses(userId) {
  const set = likes.get(userId);
  if (!set) return [];
  return courses.filter((course) => set.has(course.id));
}

function toggleLike(userId, courseId) {
  const course = findCourse(courseId);
  const set = likes.get(userId) || new Set();
  if (set.has(course.id)) {
    set.delete(course.id);
    course.likesCount -= 1;
  } else {
    set.add(course.id);
    course.likesCount += 1;
  }
  likes.set(userId, set);
  return { liked: set.has(course.id), likesCount: course.likesCount };
}

function createUser({ email, username, nickname, password }) {
  const timestamp = now();
  const user = {
    id: Math.max(0, ...users.map((item) => item.id)) + 1,
    email,
    username,
    password,
    nickname,
    avatar: DEFAULT_AVATAR,
    sex: 0,
    company: "",
    bio: "",
    role: 0,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  users.push(user);
  return user;
}

function deleteUser(userId) {
  const index = users.findIndex((item) => item.id === userId);
  if (index >= 0) users.splice(index, 1);
  likes.delete(userId);
}

module.exports = {
  categories,
  courses,
  articles,
  settings,
  findCategory,
  findCourse,
  findChapter,
  findArticle,
  findUser,
  findUserByLogin,
  findUserByEmail,
  findUserByUsername,
  chaptersOfCourse,
  isLiked,
  likedCourses,
  toggleLike,
  createUser,
  deleteUser,
};
