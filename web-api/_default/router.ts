import { Router } from "express";
import HttpResponse from "../../shared/response";

const router = Router();

router.get("/", (_, res, _2) => {
  res.json(new HttpResponse(true, "_default"));
});

export default router;
