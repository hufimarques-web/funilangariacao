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

## O que falta ligar

- **Vídeo:** pôr o VSL em `public/vsl.mp4` (1080×1920) e mudar `VIDEO_SRC` em `components/Video.tsx`. Até lá há uma pré-visualização que conta o tempo para testar o desbloqueio.
- **Candidaturas:** `app/api/candidatura/route.ts` valida mas ainda não guarda. Ligar o CRM ou o e-mail da equipa.
- **Agenda:** `lib/agenda.ts` usa uma agenda de exemplo. Trocar `ocupado()` pela agenda real (Google Calendar, Calendly, CRM) e criar o evento em `app/api/marcacao/route.ts`.
- **FAQ:** três respostas marcadas `tbc` em `lib/content.ts` esperam confirmação da equipa.
