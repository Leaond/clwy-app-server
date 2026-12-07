function paginate(list, query = {}) {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.max(parseInt(query.limit, 10) || 10, 1);
  const start = (page - 1) * limit;
  return {
    items: list.slice(start, start + limit),
    pagination: { page, limit, total: list.length },
  };
}

module.exports = { paginate };
