// middleware/auth.js ESM version

import jwt from "jsonwebtoken";

export default function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, "SECRET_KEY");
    req.userId = decoded.userId;  
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}