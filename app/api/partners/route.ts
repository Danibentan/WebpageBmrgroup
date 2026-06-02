import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

type PartnerPayload = {
  nombreApellido?: unknown;
  matricula?: unknown;
  estudio?: unknown;
  zona?: unknown;
  email?: unknown;
  telefono?: unknown;
  consentimiento?: unknown;
  website?: unknown;
};

type ValidPartnerPayload = {
  nombreApellido: string;
  matricula: string;
  estudio: string;
  zona: string;
  email: string;
  telefono: string;
  consentimiento: true;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

const asText = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

function validatePayload(payload: PartnerPayload): { data: ValidPartnerPayload; errors: string[] } {
  const data = {
    nombreApellido: asText(payload.nombreApellido),
    matricula: asText(payload.matricula),
    estudio: asText(payload.estudio),
    zona: asText(payload.zona),
    email: asText(payload.email),
    telefono: asText(payload.telefono),
    consentimiento: payload.consentimiento === true
  };

  const errors: string[] = [];

  if (!data.nombreApellido) errors.push('nombre y apellido');
  if (!data.matricula) errors.push('matrícula profesional');
  if (!data.zona) errors.push('localidad/zona');
  if (!data.email || !emailPattern.test(data.email)) errors.push('email válido');
  if (!data.telefono) errors.push('teléfono/WhatsApp');
  if (!data.consentimiento) errors.push('consentimiento de contacto');

  return {
    data: { ...data, consentimiento: true },
    errors
  };
}

function row(label: string, value: string) {
  return `<tr><td style="padding:8px 12px;font-weight:700;border-bottom:1px solid #eadfc8;color:#14223D">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #eadfc8;color:#2A2418">${escapeHtml(value || '-')}</td></tr>`;
}

function buildPartnerEmailHtml(payload: ValidPartnerPayload, createdAt: Date) {
  return `
    <div style="font-family:Arial,sans-serif;color:#14223D;background:#F4EEDE;padding:24px">
      <h1 style="margin:0 0 8px;font-family:Georgia,serif;font-size:30px;color:#14223D">Nuevo partner arquitecto</h1>
      <p style="margin:0 0 20px;color:#6B6655">Solicitud recibida el ${escapeHtml(createdAt.toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' }))}</p>
      <table style="border-collapse:collapse;width:100%;max-width:760px;background:#FFFDF8;border:1px solid #eadfc8">
        ${row('Nombre y apellido', payload.nombreApellido)}
        ${row('Matrícula profesional', payload.matricula)}
        ${row('Estudio / empresa', payload.estudio)}
        ${row('Localidad / zona', payload.zona)}
        ${row('Email', payload.email)}
        ${row('Teléfono / WhatsApp', payload.telefono)}
        ${row('Consentimiento de contacto', 'Aceptado')}
        ${row('Fecha', createdAt.toISOString())}
      </table>
    </div>
  `;
}

async function sendPartnerEmail(payload: ValidPartnerPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  // Reutiliza el remitente verificado que ya usan las notificaciones del sitio/tienda.
  // TODO: Verificar el dominio en Resend antes de configurar CONTACT_FROM_EMAIL en producción.
  const from = process.env.CONTACT_FROM_EMAIL;
  // TODO: Configurar BMR_NOTIF_EMAIL=panamericanglass@gmail.com en Vercel.
  const to = process.env.BMR_NOTIF_EMAIL || process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    throw new Error('Missing Resend configuration: RESEND_API_KEY / CONTACT_FROM_EMAIL / BMR_NOTIF_EMAIL');
  }

  const createdAt = new Date();
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: `Nuevo partner arquitecto · ${payload.nombreApellido}`,
      html: buildPartnerEmailHtml(payload, createdAt)
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend partner error ${response.status}: ${errorText}`);
  }
}

export async function POST(request: Request) {
  try {
    // TODO: Agregar rate limiting por IP cuando el proyecto incorpore middleware o storage compartido para límites de envío.
    const body = (await request.json()) as PartnerPayload;

    if (asText(body.website)) {
      return NextResponse.json({ error: 'Solicitud rechazada.' }, { status: 400 });
    }

    const { data, errors } = validatePayload(body);
    if (errors.length > 0) {
      return NextResponse.json({ error: `Faltan campos requeridos: ${errors.join(', ')}.` }, { status: 400 });
    }

    await sendPartnerEmail(data);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error('[PARTNERS] Error submitting partner form', error);
    return NextResponse.json({ error: 'No pudimos enviar la solicitud de alta.' }, { status: 500 });
  }
}
