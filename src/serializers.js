const store = require('./store');
const { abs } = require('./utils/url');

function userPublic(user) {
  return {
    id: user.id,
    username: user.username,
    nickname: user.nickname,
    avatar: abs(user.avatar),
    company: user.company,
  };
}

function userFull(user, withDeleted = false) {
  const payload = {
    id: user.id,
    email: user.email,
    username: user.username,
    nickname: user.nickname,
    avatar: abs(user.avatar),
    sex: user.sex,
    company: user.company,
    bio: user.bio,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
  if (withDeleted) payload.deleted = false;
  return payload;
}

function teacher(user) {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    nickname: user.nickname,
    avatar: abs(user.avatar),
    sex: user.sex,
    company: user.company,
    bio: user.bio,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function categoryBrief(category) {
  return { id: category.id, name: category.name };
}

function courseBrief(course) {
  return {
    id: course.id,
    createdAt: course.createdAt,
    updatedAt: course.updatedAt,
    name: course.name,
    image: abs(course.image),
    recommended: course.recommended,
    introductory: course.introductory,
    likesCount: course.likesCount,
    chaptersCount: course.chaptersCount,
    categoryId: course.categoryId,
    userId: course.userId,
    category: categoryBrief(store.findCategory(course.categoryId)),
    user: userPublic(store.findUser(course.userId)),
  };
}

function courseDetail(course, liked) {
  return {
    course: {
      id: course.id,
      createdAt: course.createdAt,
      updatedAt: course.updatedAt,
      name: course.name,
      image: abs(course.image),
      recommended: course.recommended,
      introductory: course.introductory,
      content: course.content,
      likesCount: course.likesCount,
      chaptersCount: course.chaptersCount,
      categoryId: course.categoryId,
      userId: course.userId,
    },
    category: categoryBrief(store.findCategory(course.categoryId)),
    user: userPublic(store.findUser(course.userId)),
    chapters: store.chaptersOfCourse(course.id).map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      rank: chapter.rank,
      createdAt: chapter.createdAt,
    })),
    liked,
  };
}

function chapterDetail(chapter) {
  const course = store.findCourse(chapter.courseId);
  return {
    chapter: {
      id: chapter.id,
      createdAt: chapter.createdAt,
      updatedAt: chapter.updatedAt,
      title: chapter.title,
      content: chapter.content,
      video: abs(chapter.video),
      rank: chapter.rank,
      courseId: chapter.courseId,
    },
    course: {
      id: course.id,
      name: course.name,
      image: abs(course.image),
      chaptersCount: course.chaptersCount,
    },
    user: userPublic(store.findUser(course.userId)),
    chapters: store.chaptersOfCourse(course.id).map((item) => ({
      id: item.id,
      title: item.title,
      rank: item.rank,
    })),
  };
}

function likedCourseBrief(course) {
  return {
    id: course.id,
    name: course.name,
    image: abs(course.image),
    chaptersCount: course.chaptersCount,
    user: userPublic(store.findUser(course.userId)),
  };
}

function articleBrief(article) {
  return {
    id: article.id,
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
    title: article.title,
  };
}

function articleDetail(article) {
  return {
    id: article.id,
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
    title: article.title,
    content: article.content,
  };
}

module.exports = {
  userPublic,
  userFull,
  teacher,
  courseBrief,
  courseDetail,
  chapterDetail,
  likedCourseBrief,
  articleBrief,
  articleDetail,
};
