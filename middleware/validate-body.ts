import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
import HttpException from "../shared/exception";

export default function validateBody(schema: ZodObject<any>) {
  return (req: Request, _: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      throw new HttpException("Bad request", 400);
    }

    req.body = result.data;

    next();
  };
}
