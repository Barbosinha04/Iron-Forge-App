import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, appointmentsTable } from "@workspace/db";
import {
  CreateAppointmentBody,
  ListAppointmentsResponse,
  ListAppointmentsQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/appointments", async (req, res): Promise<void> => {
  const params = ListAppointmentsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const rows = params.data.email
    ? await db
        .select()
        .from(appointmentsTable)
        .where(eq(appointmentsTable.email, params.data.email))
        .orderBy(desc(appointmentsTable.dataTreino))
    : await db
        .select()
        .from(appointmentsTable)
        .orderBy(desc(appointmentsTable.dataTreino));

  res.json(ListAppointmentsResponse.parse(rows));
});

router.post("/appointments", async (req, res): Promise<void> => {
  const parsed = CreateAppointmentBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid appointment body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .insert(appointmentsTable)
    .values(parsed.data)
    .returning();

  req.log.info({ id: row.id }, "Appointment created");
  res.status(201).json(row);
});

export default router;

export const agendarAlias: IRouter = Router();
agendarAlias.post("/agendar", async (req, res): Promise<void> => {
  const parsed = CreateAppointmentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .insert(appointmentsTable)
    .values(parsed.data)
    .returning();
  res.status(201).json(row);
});
