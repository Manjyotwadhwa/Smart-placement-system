const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    let token;

    // 1. Check if token exists in request headers
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // Header looks like: "Bearer eyJhbG..."
      token = req.headers.authorization.split(" ")[1];
    }

    // 2. If no token found, block the request
    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    // 3. Verify the token using your JWT_SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Find the user from the token's payload and attach to request
    req.user = await User.findById(decoded.id).select("-password");

    // 5. Move on to the actual route
    next();

  } catch (error) {
    res.status(401).json({ message: "Token invalid or expired" });
  }
};

module.exports = { protect };