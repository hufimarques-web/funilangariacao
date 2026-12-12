// Ligação ao CRM (crm-wholetaling), só no servidor.
// Configurar na Vercel deste projeto:
//   CRM_URL           = https://crm-wholetaling.vercel.app
//   CRM_FUNIL_SECRET  = o mesmo valor que FUNIL_SECRET no projeto do CRM
// Sem estas variáveis o funil funciona em modo de exemplo (nada é enviado).
import { type Answers, type Field, visibleSteps, digits } from "./form";
import { eur } from "./content";

const base = () => process.env.CRM_URL?.replace(/\/$/, "");
const secret = () => process.env.CRM_FUNIL_SECRET;

export const crmOn = () => !!(base() && secret() && secret()!.length >= 24);

export function crm(path: string, init: RequestInit = {}) {
  return fetch(`${base()}/api/funil${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret()}` },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
}

function shown(f: Field, v: Answers[string]): string {
  if (Array.isArray(v)) return v.join(", ");
  if (f.type === "check") return v === "sim" ? "Sim" : "Não";
  if (f.type === "money") return eur(Number(digits(v)));
  if (f.type === "tel") return `+351 ${digits(v)}`;
  return String(v ?? "");
}

/** Perguntas e respostas, pela ordem do formulário, para a ficha no CRM. */
export function respostas(a: Answers) {
  return visibleSteps(a).flatMap((s) =>
    s.fields.map((f) => ({ pergunta: ("label" in f && f.label) || s.title, resposta: shown(f, a[f.k]) })),
  );
}

