import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// ── Tipi ────────────────────────────────────────────────────────────────────
interface FormData {
  nome: string;
  email: string;
  telefono: string;
  servizio: string;
  data: string;
  luogo: string;
  visione: string;
  fonte: string;
}

// ── Sicurezza: limiti, whitelist, escape, rate limit ────────────────────────
const MAX_BODY_BYTES = 10_000;
const LIMITS = {
  nome: 100,
  email: 254, // RFC 5321
  telefono: 30,
  luogo: 100,
  visione: 2000,
} as const;

// Devono restare allineati a SERVICES / SOURCES in PreventivoBrief.tsx
const ALLOWED_SERVICES = ['Matrimoni', 'Portrait', 'Pet Photo', 'Sport', 'WildLife'];
const ALLOWED_SOURCES = ['Instagram', 'Passaparola', 'Google', 'Altro'];

const EMAIL_RE = /^[^\s@<>"'`;,()[\]\\]+@[^\s@<>"'`;,()[\]\\]+\.[^\s@<>"'`;,()[\]\\]{2,}$/;
// Telefono: testo libero (già senza caratteri di controllo e già escapato nel
// template), ma deve contenere almeno 5 cifre. Così "+39 333 000 0000 (WhatsApp)"
// o "333 1234567 int. 5" sono accettati.
const MIN_PHONE_DIGITS = 5;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Escape HTML: ogni valore inserito nel template email passa da qui. */
function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Rimuove i caratteri di controllo (CR/LF inclusi → niente header injection). */
function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== 'string') return '';
  const re = multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(re, ' ').trim().slice(0, max);
}

// Rate limit in memoria: best-effort per istanza serverless (non condiviso tra
// istanze). Per una protezione forte usare Vercel Firewall / BotID.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

function clientIp(req: NextRequest): string {
  return (
    req.headers.get('x-real-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

/** Accetta solo richieste provenienti dallo stesso host (anti-CSRF / uso da terzi). */
function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).host === req.nextUrl.host;
  } catch {
    return false;
  }
}

// ── Helper: formatta la data in italiano ────────────────────────────────────
function formatData(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('it-IT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

// ── Template HTML email (tutti i valori utente passano da esc()) ────────────
function buildHtml(f: FormData): string {
  const firstName = f.nome.split(' ')[0];
  return `
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nuova Richiesta Preventivo</title>
</head>
<body style="margin:0;padding:0;background:#0f0f0f;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#ffffff;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0f0f0f;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#1A1A1A;border:1px solid #2a2a2a;max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="padding:48px 48px 32px;border-bottom:1px solid #2a2a2a;text-align:center;">
              <p style="margin:0 0 12px;font-size:10px;letter-spacing:0.5em;text-transform:uppercase;color:#C5A059;">
                Nuova Richiesta
              </p>
              <h1 style="margin:0;font-size:28px;font-weight:300;color:#ffffff;letter-spacing:0.05em;">
                Aldo Giuliani Photography
              </h1>
              <div style="margin:24px auto 0;width:60px;height:1px;background:linear-gradient(to right,transparent,#C5A059,transparent);"></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 48px;">

              <!-- Servizio badge -->
              <p style="display:inline-block;margin:0 0 32px;padding:6px 16px;border:1px solid #C5A059;font-size:10px;letter-spacing:0.4em;text-transform:uppercase;color:#C5A059;">
                ${esc(f.servizio) || 'Non specificato'}
              </p>

              <!-- Dati principali -->
              <table width="100%" cellpadding="0" cellspacing="0">
                ${row('Nome e Cognome', esc(f.nome))}
                ${row('Email', `<a href="mailto:${esc(f.email)}" style="color:#C5A059;text-decoration:none;">${esc(f.email)}</a>`)}
                ${f.telefono ? row('Telefono', `<a href="tel:${esc(f.telefono.replace(/[^+0-9]/g, ''))}" style="color:#C5A059;text-decoration:none;">${esc(f.telefono)}</a>`) : ''}
                ${f.data ? row('Data Evento', esc(formatData(f.data))) : ''}
                ${f.luogo ? row('Luogo / Città', esc(f.luogo)) : ''}
                ${f.fonte ? row('Come ci ha conosciuto', esc(f.fonte)) : ''}
              </table>

              <!-- Visione narrativa -->
              ${f.visione ? `
              <div style="margin-top:32px;padding:24px;border-left:2px solid #C5A059;background:#222;">
                <p style="margin:0 0 10px;font-size:9px;letter-spacing:0.4em;text-transform:uppercase;color:#C5A059;">
                  Visione Narrativa
                </p>
                <p style="margin:0;font-size:14px;line-height:1.8;color:#ffffff99;font-style:italic;">
                  "${esc(f.visione).replace(/\n/g, '<br />')}"
                </p>
              </div>` : ''}

              <!-- CTA risposta -->
              <div style="margin-top:40px;text-align:center;">
                <a href="mailto:${esc(f.email)}?subject=Re:%20Richiesta%20Preventivo%20${encodeURIComponent(f.servizio)}&amp;body=Ciao%20${encodeURIComponent(firstName)}%2C"
                   style="display:inline-block;padding:14px 32px;border:1px solid #C5A059;color:#C5A059;font-size:10px;letter-spacing:0.4em;text-transform:uppercase;text-decoration:none;">
                  Rispondi a ${esc(firstName)}
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 48px;border-top:1px solid #2a2a2a;text-align:center;">
              <p style="margin:0;font-size:10px;color:#ffffff22;letter-spacing:0.2em;">
                Richiesta inviata tramite aldogiuliani.it
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

function row(label: string, value: string): string {
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #2a2a2a;vertical-align:top;width:40%;">
        <span style="font-size:9px;letter-spacing:0.3em;text-transform:uppercase;color:#ffffff40;">${label}</span>
      </td>
      <td style="padding:10px 0 10px 16px;border-bottom:1px solid #2a2a2a;vertical-align:top;">
        <span style="font-size:13px;color:#ffffffcc;font-weight:300;">${value}</span>
      </td>
    </tr>
  `;
}

// ── API Route Handler ────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  // 1. Solo richieste dal nostro stesso sito
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: 'Richiesta non consentita.' }, { status: 403 });
  }

  // 2. Rate limit per IP
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: 'Troppe richieste. Riprova tra qualche minuto.' },
      { status: 429, headers: { 'Retry-After': String(RATE_WINDOW_MS / 1000) } }
    );
  }

  // 3. Validazione variabili d'ambiente
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!gmailUser || !gmailPass || !contactEmail) {
    console.error("[preventivo/route] Variabili d'ambiente mancanti");
    return NextResponse.json(
      { error: "Configurazione server incompleta. Contattare l'amministratore." },
      { status: 500 }
    );
  }

  // 4. Parsing body con limite di dimensione
  let raw: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Richiesta troppo grande.' }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('shape');
    raw = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Dati non validi.' }, { status: 400 });
  }

  // 5. Honeypot anti-bot: il campo "sito" è nascosto agli utenti reali.
  //    Se compilato fingiamo successo senza inviare nulla.
  if (typeof raw.sito === 'string' && raw.sito.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  // 6. Sanificazione + validazione (whitelist, non blacklist)
  const formData: FormData = {
    nome: clean(raw.nome, LIMITS.nome),
    email: clean(raw.email, LIMITS.email),
    telefono: clean(raw.telefono, LIMITS.telefono),
    servizio: clean(raw.servizio, 30),
    data: clean(raw.data, 10),
    luogo: clean(raw.luogo, LIMITS.luogo),
    visione: clean(raw.visione, LIMITS.visione, true),
    fonte: clean(raw.fonte, 30),
  };

  if (!formData.nome || !formData.email || !formData.servizio) {
    return NextResponse.json(
      { error: 'Campi obbligatori mancanti (nome, email, servizio).' },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(formData.email)) {
    return NextResponse.json({ error: 'Indirizzo email non valido.' }, { status: 400 });
  }
  if (!ALLOWED_SERVICES.includes(formData.servizio)) {
    return NextResponse.json({ error: 'Servizio non valido.' }, { status: 400 });
  }
  if (formData.telefono && formData.telefono.replace(/\D/g, '').length < MIN_PHONE_DIGITS) {
    return NextResponse.json({ error: 'Numero di telefono non valido.' }, { status: 400 });
  }
  if (formData.data && (!DATE_RE.test(formData.data) || Number.isNaN(new Date(formData.data).getTime()))) {
    return NextResponse.json({ error: 'Data non valida.' }, { status: 400 });
  }
  if (formData.fonte && !ALLOWED_SOURCES.includes(formData.fonte)) {
    return NextResponse.json({ error: 'Valore non valido.' }, { status: 400 });
  }

  // 7. Configurazione trasporto SMTP
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // STARTTLS
    requireTLS: true,
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  });

  // 8. Invio email
  try {
    await transporter.sendMail({
      from: `"Aldo Giuliani Photography — Sito Web" <${gmailUser}>`,
      to: contactEmail,
      replyTo: { name: formData.nome.replace(/["<>\\]/g, ''), address: formData.email },
      subject: `📸 Nuova richiesta: ${formData.servizio} — ${formData.nome}`,
      html: buildHtml(formData),
      text: [
        `NUOVA RICHIESTA PREVENTIVO`,
        `Servizio: ${formData.servizio}`,
        `Nome: ${formData.nome}`,
        `Email: ${formData.email}`,
        formData.telefono ? `Telefono: ${formData.telefono}` : '',
        formData.data ? `Data evento: ${formatData(formData.data)}` : '',
        formData.luogo ? `Luogo: ${formData.luogo}` : '',
        formData.visione ? `\nVisione:\n${formData.visione}` : '',
        formData.fonte ? `Come ci ha conosciuto: ${formData.fonte}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[preventivo/route] Errore invio email:', err);
    return NextResponse.json(
      { error: 'Impossibile inviare il messaggio. Riprova o contattaci direttamente.' },
      { status: 500 }
    );
  }
}
