import { NextFunction, Request, Response } from "express";
import logger from "../logger";

export function logRequest(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const start = process.hrtime();

  res.on("finish", () => {
    const [seconds, nanoseconds] = process.hrtime(start);
    const durationMs = (seconds * 1000 + nanoseconds / 1e6).toFixed(2);

    logger.debug(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs} ms`,
    );
  });

  next();
}
