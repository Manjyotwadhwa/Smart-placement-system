const adminOnly = (req, res, next) => {
  // protect middleware runs first — so req.user already exists
  if (req.user && req.user.role === "admin") {
    next(); // is admin — allow
  } else {
    res.status(403).json({
      message: "Access denied. Admins only.",
    });
  }
};

module.exports = { adminOnly };