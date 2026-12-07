function ok(res, message, data = {}, status = 200) {
  return res.status(status).json({ status: true, message, data });
}

function fail(res, status, message) {
  return res.status(status).json({ status: false, message, data: {} });
}

module.exports = { ok, fail };
