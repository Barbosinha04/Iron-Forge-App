import { Router, type IRouter, type Request, type Response } from "express";
import { eq, desc } from "drizzle-orm";
import { db, appointmentsTable } from "@workspace/db";
import {
  CreateAppointmentBody,
  ListAppointmentsResponse,
  ListAppointmentsQueryParams,
} from "@workspace/api-zod";
import { sendAppointmentConfirmation } from "../lib/mailer";

async function createAppointmentHandler(
  req: Request,
  res: Response,
): Promise<void> {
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

  // Fire-and-forget email so a mail failure never breaks the request.
  sendAppointmentConfirmation({
    nomeAluno: row.nomeAluno,
    email: row.email,
    dataTreino: row.dataTreino,
    horaTreino: row.horaTreino,
    objetivo: row.objetivo,
    experiencia: row.experiencia,
  })
    .then((result) => {
      if (!result.sent) {
        req.log.warn(
          { id: row.id, reason: result.reason },
          "Confirmation email not sent",
        );
      }
    })
    .catch((err) => {
      req.log.error({ err, id: row.id }, "Confirmation email threw");
    });

  res.status(201).json(row);
}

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

router.post("/appointments", createAppointmentHandler);

export default router;

export const agendarAlias: IRouter = Router();
agendarAlias.post("/agendar", createAppointmentHandler);
