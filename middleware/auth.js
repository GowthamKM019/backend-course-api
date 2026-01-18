// middleware/auth.js
module.exports = function auth(req, res, next) {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey || apiKey !== "test123") {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
};
