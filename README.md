# Funil de angariação · Qamar Properties

Funil para angariar imóveis de proprietários na Região de Aveiro, em **Next.js** (App Router, TypeScript).
Começa depois do criativo do Meta: o proprietário vê o VSL, candidata a casa, marca a avaliação e recebe a confirmação.

| Rota | Passo |
|---|---|
| `/` | 2 · Oferta com o VSL (9:16). O botão de candidatura só desbloqueia depois de 30 s de vídeo |
| `/candidatura` | 3 · Candidatura por passos (12 a 13 perguntas), com filtro de quem não cumpre os critérios |
| `/marcacao` | 4 · Calendário com as horas livres da equipa |
| `/confirmacao` | 5 · Avaliação marcada ou pedido de chamada |
| `POST /api/candidatura` | Valida a candidatura com as mesmas regras do formulário |
| `GET /api/agenda?desde=AAAA-MM-DD` | Horas livres das próximas 4 semanas |
| `POST /api/marcacao` | Reserva uma hora (recusa horas ocupadas com 409) |

## Correr

```bash
npm install
npm run dev
```

Abre em http://localhost:3000. Para produção: `npm run build` e `npm start`, ou publicar na Vercel.

## Onde mudar

- **Textos da página:** `lib/content.ts`
- **Perguntas e critérios da candidatura:** `lib/form.ts` (apartamentos e moradias com licença de habitação, Região de Aveiro, até 400 000 €)
- **Horários e agenda:** `lib/agenda.ts`
- **Design (azul-marinho, vidro, animações):** `app/globals.css` e `components/Motion.tsx`

## Ligação ao CRM

As candidaturas e as marcações vão para o CRM (crm-wholetaling), em **Imóveis → Angariação** e **Imóveis → Agenda de avaliações**. O funil lê as horas livres da agenda do CRM, por isso as duas agendas são a mesma.

Na Vercel deste projeto (Settings → Environment Variables):

| Variável | Valor |
|---|---|
| `CRM_URL` | `https://crm-wholetaling.vercel.app` |
| `CRM_FUNIL_SECRET` | o mesmo valor que `FUNIL_SECRET` no projeto do CRM |

Sem estas variáveis o funil funciona em modo de exemplo: aceita a candidatura mas não a guarda, e mostra uma agenda de exemplo (`lib/agenda.ts`). Se o CRM falhar, o funil mostra um erro em vez de perder a candidatura.

O horário da equipa muda-se no CRM, em `src/mediation/agenda.ts`.

## O que falta ligar

- **Vídeo:** pôr o VSL em `public/vsl.mp4` (1080×1920) e mudar `VIDEO_SRC` em `components/Video.tsx`. Até lá há uma pré-visualização que conta o tempo para testar o desbloqueio.
- **FAQ:** três respostas marcadas `tbc` em `lib/content.ts` esperam confirmação da equipa.
