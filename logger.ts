import pino from "pino";
import env from "./env";

const logger = pino({
  level: env.SERVER_LOG_LEVEL,
  transport:
    process.env.NODE_ENV === "production"
      ? undefined
      : {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "yyyy-mm-dd HH:MM:ss",
            ignore: "hostname",
          },
        },
});

export default logger;
