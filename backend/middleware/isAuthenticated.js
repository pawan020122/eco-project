import jwt from "jsonwebtoken";

const isAuthenticated = (req, res, next) => {
  const authorization = req.headers.authorization;
  const bearerToken = authorization?.match(/^Bearer\s+(\S+)$/i)?.[1];
  const tokens = [...new Set([bearerToken, req.cookies?.token].filter(Boolean))];

  if (tokens.length === 0) {
    return res.status(401).json({
      success: false,
      message: "Authentication token not found",
    });
  }

  for (const token of tokens) {
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.SECRET_KEY);
    } catch (error) {
      console.warn("Authentication token rejected:", error.name);
      continue;
    }

    if (decoded.userId) {
      req.userId = decoded.userId;
      return next();
    }
  }

  return res.status(401).json({
    success: false,
    message: "Invalid or expired token",
  });
};

export default isAuthenticated;