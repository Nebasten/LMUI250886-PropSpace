const jwt = require('jsonwebtoken');
const User = require('../models/User');

// checks that the request has a valid JWT token before letting it through
const protect = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    // token comes in as "Bearer <token>"
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach the user to the request so controllers can use it
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User no longer exists' });
    }

    req.user = user;
    next();
  } catch (err) {
    // covers both invalid signature and expired token
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Session expired, please login again' });
    }
    return res.status(401).json({ message: 'Not authorized, token invalid' });
  }
};

// like protect, but doesn't block the request if there's no token -
// just attaches req.user if a valid token happens to be present.
// useful for routes that are public but behave slightly differently for logged in users
const optionalAuth = async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    return next(); // no token, just continue as a guest
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (user) {
      req.user = user;
    }
  } catch (err) {
    // invalid/expired token on an optional route - just ignore it and continue as guest
  }

  next();
};

module.exports = { protect, optionalAuth };
