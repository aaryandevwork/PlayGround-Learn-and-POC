
import { readAccessToken } from "../utils/auth.util.js";

export const authenticate = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Access token is required",
    });
  }

  const accessToken = authorization.split(" ")[1];

  try {
    const decoded = readAccessToken(accessToken);

    req.user = decoded;

    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired access token",
    });
  }
};


export const authorizeAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Authentication is required",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "User is not authorized for this action",
    });
  }

  return next();
};
