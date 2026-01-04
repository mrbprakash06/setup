import { json, Router } from "express";
import _defaultRouter from "./_default/router";

const router = Router();
router.use(json());

router.use("/", _defaultRouter);

export default router;
