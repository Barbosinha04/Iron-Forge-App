import nodemailer, { type Transporter } from "nodemailer";
import { logger } from "./logger";

let cachedTransporter: Transporter | null = null;
let warnedMissingCredentials = false;

function getTransporter(): Transporter | null {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    if (!warnedMissingCredentials) {
      logger.warn(
        "EMAIL_USER and EMAIL_PASS are not configured — appointment confirmation emails will be skipped.",
      );
      warnedMissingCredentials = true;
    }
    return null;
  }

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });
  }

  return cachedTransporter;
}

const MONTHS_PT = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

function formatDatePtBr(isoDate: string): string {
  // isoDate: YYYY-MM-DD
  const [yearStr, monthStr, dayStr] = isoDate.split("-");
  const year = Number(yearStr);
  const monthIdx = Number(monthStr) - 1;
  const day = Number(dayStr);
  if (
    !Number.isFinite(year) ||
    !Number.isFinite(day) ||
    monthIdx < 0 ||
    monthIdx > 11
  ) {
    return isoDate;
  }
  return `${day} de ${MONTHS_PT[monthIdx]} de ${year}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface AppointmentConfirmationData {
  nomeAluno: string;
  email: string;
  dataTreino: string;
  horaTreino: string;
  objetivo: string;
  experiencia: string;
}

function buildHtml(data: AppointmentConfirmationData): string {
  const nome = escapeHtml(data.nomeAluno);
  const dataFormatada = escapeHtml(formatDatePtBr(data.dataTreino));
  const hora = escapeHtml(data.horaTreino);
  const objetivo = escapeHtml(data.objetivo);
  const experiencia = escapeHtml(data.experiencia);

  return `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Iron Forge - Agendamento Confirmado</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0a0a0a;font-family:Arial,Helvetica,sans-serif;color:#e5e5e5;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0a0a0a;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#141414;border:1px solid #2a2a2a;">
            <!-- Header -->
            <tr>
              <td style="background:linear-gradient(135deg,#1a1a1a 0%,#0a0a0a 100%);border-bottom:3px solid #f25c1f;padding:32px 32px 24px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td>
                      <div style="font-size:12px;letter-spacing:4px;color:#f25c1f;text-transform:uppercase;font-weight:700;margin-bottom:8px;">
                        IRON FORGE
                      </div>
                      <div style="font-size:28px;line-height:1.1;color:#ffffff;font-weight:900;text-transform:uppercase;letter-spacing:1px;">
                        Agendamento<br/>
                        <span style="color:#f25c1f;">Confirmado.</span>
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Greeting -->
            <tr>
              <td style="padding:32px 32px 8px 32px;">
                <p style="margin:0 0 16px 0;font-size:16px;line-height:1.6;color:#e5e5e5;">
                  Fala, <strong style="color:#ffffff;">${nome}</strong>.
                </p>
                <p style="margin:0 0 8px 0;font-size:16px;line-height:1.6;color:#a3a3a3;">
                  Seu treino na Iron Forge está marcado. Apareça no horário, descansado e pronto para o trabalho. A barra não te espera, e eu também não.
                </p>
              </td>
            </tr>

            <!-- Detail card -->
            <tr>
              <td style="padding:24px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0a0a0a;border:1px solid #2a2a2a;border-left:4px solid #f25c1f;">
                  <tr>
                    <td style="padding:24px 24px 12px 24px;">
                      <div style="font-size:11px;letter-spacing:3px;color:#f25c1f;text-transform:uppercase;font-weight:700;margin-bottom:6px;">
                        Data do Treino
                      </div>
                      <div style="font-size:22px;color:#ffffff;font-weight:700;text-transform:uppercase;">
                        ${dataFormatada}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0 24px 12px 24px;">
                      <div style="height:1px;background-color:#2a2a2a;margin:8px 0;"></div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0 24px 12px 24px;">
                      <div style="font-size:11px;letter-spacing:3px;color:#f25c1f;text-transform:uppercase;font-weight:700;margin-bottom:6px;">
                        Horário
                      </div>
                      <div style="font-size:22px;color:#ffffff;font-weight:700;">${hora}</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0 24px 12px 24px;">
                      <div style="height:1px;background-color:#2a2a2a;margin:8px 0;"></div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0 24px 12px 24px;">
                      <div style="font-size:11px;letter-spacing:3px;color:#f25c1f;text-transform:uppercase;font-weight:700;margin-bottom:6px;">
                        Objetivo do Treino
                      </div>
                      <div style="font-size:18px;color:#ffffff;font-weight:600;text-transform:capitalize;">${objetivo}</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:0 24px 24px 24px;">
                      <div style="font-size:11px;letter-spacing:3px;color:#a3a3a3;text-transform:uppercase;font-weight:700;margin-top:8px;margin-bottom:6px;">
                        Nível
                      </div>
                      <div style="font-size:14px;color:#a3a3a3;text-transform:capitalize;">${experiencia}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Pep talk -->
            <tr>
              <td style="padding:8px 32px 24px 32px;">
                <p style="margin:0 0 16px 0;font-size:15px;line-height:1.6;color:#a3a3a3;">
                  Chegue 10 minutos antes. Traga garrafa cheia, toalha e disposição. Resultado se constrói repetição por repetição — e o seu começa agora.
                </p>
                <div style="border-left:3px solid #d92a1c;padding-left:14px;font-size:14px;color:#ffffff;font-style:italic;line-height:1.5;">
                  "SUOR, FERRO E SILÊNCIO."
                </div>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#0a0a0a;border-top:1px solid #2a2a2a;padding:20px 32px;">
                <p style="margin:0 0 6px 0;font-size:12px;color:#737373;text-align:center;letter-spacing:1px;text-transform:uppercase;">
                  IRON FORGE — Personal Training
                </p>
                <p style="margin:0;font-size:11px;color:#525252;text-align:center;">
                  Esta é uma confirmação automática do seu agendamento.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildText(data: AppointmentConfirmationData): string {
  return [
    `IRON FORGE — Agendamento Confirmado`,
    ``,
    `Fala, ${data.nomeAluno}.`,
    ``,
    `Seu treino está marcado:`,
    `- Data: ${formatDatePtBr(data.dataTreino)}`,
    `- Horário: ${data.horaTreino}`,
    `- Objetivo: ${data.objetivo}`,
    `- Nível: ${data.experiencia}`,
    ``,
    `Chegue 10 minutos antes. Traga garrafa cheia, toalha e disposição.`,
    ``,
    `"Suor, ferro e silêncio."`,
    `IRON FORGE — Personal Training`,
  ].join("\n");
}

export async function sendAppointmentConfirmation(
  data: AppointmentConfirmationData,
): Promise<{ sent: boolean; reason?: string }> {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: "missing-credentials" };
  }

  try {
    const info = await transporter.sendMail({
      from: `"Iron Forge" <${process.env.EMAIL_USER}>`,
      to: data.email,
      subject: "Iron Forge - Agendamento Confirmado!",
      text: buildText(data),
      html: buildHtml(data),
    });

    logger.info(
      { messageId: info.messageId, to: data.email },
      "Appointment confirmation email sent",
    );
    return { sent: true };
  } catch (err) {
    logger.error(
      { err, to: data.email },
      "Failed to send appointment confirmation email",
    );
    return {
      sent: false,
      reason: err instanceof Error ? err.message : "unknown",
    };
  }
}
