import { Router, type IRouter } from "express";
import healthRouter from "./health";
import appointmentsRouter, { agendarAlias } from "./appointments";

const router: IRouter = Router();

router.use(healthRouter);
router.use(appointmentsRouter);
router.use(agendarAlias);

export default router;
