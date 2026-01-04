import "dotenv/config";
import http from "node:http";
import db from "./db";
import env from "./env";
import logger from "./logger";
import web from "./web";

declare global {
  namespace Express {
    interface Request {
      _query?: any;
    }
  }
}

const port = env.SERVER_PORT;
const server = http.createServer(web);

async function bootstrap() {
  await db.$connect();

  server.listen(port, async () => {
    logger.info(`Server started at port ${port}`);
  });
}

let shuttingDown = false;
async function shutdown(signal: string, status = 1) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  logger.info(`Received ${signal}. Shutting down`);

  // Close resources
  server.close();
  db.$disconnect().catch(() => {});

  process.exit(status);
}

process.on("uncaughtException", async (err) => {
  logger.error(err.stack);
  await shutdown("UNCAUGHT_EXCEPTION", 1);
});

process.on("unhandledRejection", async (err) => {
  if (err instanceof Error) {
    logger.error(err.stack);
  }
  await shutdown("UNHANDLED_REJECTION", 1);
});

void bootstrap();
