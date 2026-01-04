import cors from "cors";
import express from "express";
import db from "./db";
import env from "./env";
import handleError from "./middleware/handle-error";
import { logRequest } from "./middleware/log-request";
import HttpResponse from "./shared/response";
import webApiRouter from "./web-api/router";

const serverName = env.SERVER_NAME;
const corsOrigins = env.CORS_ORIGINS;

const web = express();
web.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  }),
);

web.use(logRequest);

web.get("/", (_, res, _2) => {
  res.json(new HttpResponse(true, serverName));
});

web.get("/health", async (_, res, next) => {
  try {
    // Confirm status of important resources
    await db.$queryRaw`SELECT 1`;

    res.json(
      new HttpResponse(true, "Healthy", {
        status: "OK",
        uptime: process.uptime(),
      }),
    );
  } catch (error) {
    next(error);
  }
});

web.use("/_static", express.static(env.PUBLIC_DIR));
web.use("/api/v1", webApiRouter);

web.use(handleError);

export default web;
