// ── DEV ONLY ────────────────────────────────────────────────────────────────
// Dati "worst case" per stress-testare il form /preventivo (skill break-ui).
// Attivi solo con `?data=worst` o `?data=error` e SOLO fuori da production
// (vedi PreventivoBrief.tsx). Ogni valore è plausibile oppure è il limite
// reale accettato da /api/preventivo (route.ts → LIMITS).

export type DevFormData = {
  nome: string;
  email: string;
  telefono: string;
  servizio: string;
  data: string;
  luogo: string;
  visione: string;
  fonte: string;
  sito: string;
};

export type DevState = { formData: DevFormData; submitError: string | null };

// Testo da 2000 caratteri (limite reale), con: righe vuote, emoji ZWJ,
// markup e entità da mostrare letterali, RTL, CJK, URL lungo e senza spazi.
const PARAGRAPHS = [
  'Ciao Aldo! Ci sposiamo il 31 dicembre 2031 a Castiglione della Pescaia 👰🏽‍♀️🤵🏻‍♂️ e vorremmo un reportage molto naturale, senza pose.',
  '',
  'Dettagli che contano per noi: <b>luce naturale</b> & niente flash, "momenti rubati", **nonna Ines** che balla, AT&amp;T non c\'entra niente. <script>alert(1)</script>',
  '',
  'Link con la scaletta della giornata: https://example.com/matrimonio/rossi-wisniewska-kowalczyk/programma-completo-della-giornata-con-orari-e-fornitori?versione=definitiva&revisione=3&lingua=it',
  '',
  'Ospiti internazionali: 王秀英 e 李小龍 (Pechino), نور الهدى عبد الرحمن (Dubai), Đặng Thị Ngọc Hân (Hanoi), Ólafur Darri Ólafsson (Reykjavík).',
  '',
  'Programma: cerimonia 16:30, aperitivo 17:45, cena 20:00, taglio torta 23:00, after party in spiaggia fino a notte fonda. ',
];
const LONG_VISIONE = (() => {
  let out = '';
  let i = 0;
  while (out.length < 2000) out += PARAGRAPHS[i++ % PARAGRAPHS.length] + '\n';
  return out.slice(0, 2000);
})();

export const WORST_CASE: DevFormData = {
  // 98 caratteri (limite reale: 100)
  nome: 'María José Wiśniewska-Kowalczyk de la Fuente y Montgomery-Fitzgerald III de Habsburgo-Lorena Pérez',
  email: 'bartholomew.fitzgerald-montgomery@northwind-industries-holdings-international.example.com',
  telefono: '+39 333 000 0000 (WhatsApp)',
  servizio: 'Matrimoni',
  data: '2031-12-31',
  luogo: "Villa Il Palagio di Sant'Angelo in Colle, Montalcino, Siena, Toscana, Italia (cerimonia e festa)",
  visione: LONG_VISIONE,
  fonte: 'Passaparola',
  sito: '',
};

// Messaggio reale che l'utente vede quando il server (o un proxy/CDN) risponde
// con una pagina HTML invece che JSON: res.json() lancia questo SyntaxError.
export const RAW_PARSE_ERROR = 'Unexpected token \'<\', "<!DOCTYPE "... is not valid JSON';

export function getDevState(mode: string | null): DevState | null {
  if (mode === 'worst') return { formData: WORST_CASE, submitError: null };
  if (mode === 'error') return { formData: WORST_CASE, submitError: RAW_PARSE_ERROR };
  return null;
}
