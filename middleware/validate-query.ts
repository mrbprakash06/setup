import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import HttpException from "../shared/exception";

export default function validateQuery(...schemas: z.ZodObject<any>[]) {
  return (req: Request, _: Response, next: NextFunction) => {
    try {
      let schema: z.ZodObject<any> = z.object({});
      schemas.forEach((s) => {
        schema = schema.extend(s.shape);
      });

      const result = schema.safeParse(req.query);

      if (!result.success) {
        throw new HttpException("Bad request", 400);
      }

      req._query = result.data as any;
      next();
    } catch (error) {
      next(error);
    }
  };
}
