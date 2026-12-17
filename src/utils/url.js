const DOC_ORIGIN = "http://localhost:3001";
const BASE_URL = (process.env.BASE_URL || DOC_ORIGIN).replace(/\/+$/, "");

function abs(url) {
  if (typeof url !== "string" || !url.startsWith(DOC_ORIGIN)) return url;
  return BASE_URL + url.slice(DOC_ORIGIN.length);
}

module.exports = { DOC_ORIGIN, BASE_URL, abs };
