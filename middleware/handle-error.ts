import { NextFunction, Request, Response } from "express";
import logger from "../logger";
import HttpException from "../shared/exception";
import HttpResponse from "../shared/response";

export default function handleError(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent || !req.accepts("application/json")) {
    logger.error(err.stack);
    return next(err);
  }

  let status = 500;
  let message = "Something went wrong";

  if (err instanceof HttpException) {
    status = err.status;
    message = err.message;
  }

  if (status >= 500) {
    logger.error(err);
  } else {
    logger.debug(err);
  }

  res.status(status);
  res.json(new HttpResponse(false, message));
}
