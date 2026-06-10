# HANDOFF — Simplifica.AI (site institucional)

> Resumo do estado do projeto para retomar o trabalho em outra máquina.
> Última atualização: 2026-06-09.

## 1. O que é

Site institucional da **Simplifica.AI** — empresa que democratiza/simplifica IA e
tecnologia para PMEs e comércio local, e oferece uma alternativa de custo às
grandes que pagam caro por SaaS/sistemas famosos. Também atende segurança da
informação, infraestrutura e nuvem.

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion + Lenis. **Static export** (`output: "export"`).
- **Backend:** FastAPI + SQLite — **opcional** hoje (o formulário foi desativado; o site é 100% estático).

## 2. Como rodar (PC novo)

```bash
git clone https://github.com/Edulims/pag-web-institucional-NexusTech.git
cd pag-web-institucional-NexusTech

# recriar os .env a partir do .env.example (valores são dev/local) — ver seção 6

cd frontend
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção -> frontend/out  (testar performance AQUI, não no dev)
```

Backend (opcional): `cd backend && python -m venv .venv && .venv\Scripts\Activate.ps1 && pip install -r requirements.txt && python -m uvicorn app.main:app --reload --port 8000`.

## 3. Estado atual do site

- **Nav (ordem):** Home · Soluções (`/solucoes`) · Planos (`/planos`) · Quem Somos · Contato.
- **Cases (`/cases`) está OCULTO do menu de propósito** (até organizar casos reais). A página existe; reativar adicionando `{ label: "Cases", href: "/cases" }` em `NAV_LINKS` (`frontend/src/lib/constants.ts`).
- **Empresa nova → sem métricas de prova social inventadas** (nada de "+120 negócios", "4.9/5"). Só claims de capacidade reais.
- **Atendimento multicanal** (WhatsApp, Instagram, Facebook, Telegram, Teams) — não só WhatsApp.
- **Formulário de contato DESATIVADO** → `ContactCTA` (botões WhatsApp + e-mail). `ContactForm.tsx`/`useContactForm` ficaram no código p/ reativar depois (ex.: Web3Forms/Formspree).
- **Equipe** em /quem-somos: Eduardo Lima (Fundador) e Lucas Nunes (Co-fundador); fotos em `frontend/public/team/*.png`.
- ⚠️ ISO 27001 está como "boas práticas alinhadas à ISO 27001" (não "certificado") — confirmar antes de afirmar certificação.

## 4. Performance das transições entre abas (análise + o que foi feito)

**Sintoma:** trocar de aba parecia lento.

**Causas identificadas:**
1. `next/dynamic` nas seções das páginas → o `<Link>` não faz prefetch desses chunks; baixava JS extra a cada navegação.
2. `AnimatePresence mode="wait"` no `PageTransition` → bloqueava a montagem da página nova até a saída da antiga terminar.
3. `window.scrollTo` brigando com o rAF interno do **Lenis** → jank.
4. **Dev mode (`npm run dev`) compila cada rota on-demand na 1ª visita** → maior causa da lentidão *percebida*, e **não existe em produção**.

**Implementado** (commits `8029c0b` e `aaf2557`):
1. `dynamic()` → **imports estáticos** nas páginas: as seções entram no chunk da rota, que o `<Link>` prefetcha → navegação praticamente instantânea.
2. `PageTransition` reescrito: **fade CSS leve** (`key={pathname}` + keyframe `pageIn` 0.18s, só opacidade), sem AnimatePresence/`mode="wait"`.
3. `SmoothScroll`: `lenis.scrollTo(0, { immediate: true })` no lugar do `window.scrollTo`.
4. Único `dynamic({ ssr:false })` que sobra é o `SocialFloatingBar` (widget flutuante, proposital — não afeta troca de abas).

**Como testar de verdade:** use o **build de produção** (`npm run build` e sirva `frontend/out`), nunca o dev server. Em produção a navegação é quase instantânea (Link prefetch + chunks já carregados). First Load JS por rota: ~100–164 kB.

## 5. Deploy (planejado: Vercel)

- Importar o repo no Vercel, **Root Directory = `frontend`**, framework Next.js (auto). Sem env vars. Deploy.
- Site 100% estático → não precisa hospedar backend.
- Caveat: Vercel Hobby é "não comercial"; alternativa grátis-comercial = **Cloudflare Pages** (mesmo fluxo).
- **Ainda não deployado.**

## 6. Arquivos que NÃO estão no git (recriar/copiar à mão)

- `.env`, `backend/.env`, `frontend/.env.local` → recriar a partir do **`.env.example`** (está no git). Valores são dev/local. **Nunca commitar segredos.**
- `backend/data/app.db` → SQLite ~16 KB, vazio; recriado por migração.
- `Proposta Simplifica AI (standalone).html` → confidencial; copiar por fora (pendrive/nuvem) se quiser; manter fora do git.
- `node_modules`, `.venv`, `out/`, `.next/` → regenerados.

## 7. Workflow git (entre as duas máquinas)

- **Enviar** mudanças desta máquina → GitHub: `git add ... && git commit -m "..." && git push`.
- **Receber** no outro PC (já clonado): **`git pull`** (traz o que está no GitHub).
- Regra de ouro: dê `git pull` **antes** de começar a editar na outra máquina, pra evitar conflito.

## 8. Pendências / próximos passos

- [ ] Fazer o deploy (Vercel ou Cloudflare Pages).
- [ ] Tornar o repositório privado (site de empresa).
- [ ] (Opcional) Renomear o repo no GitHub (ainda é `...-NexusTech`).
- [ ] Organizar e reativar a página `/cases` com casos reais.
- [ ] (Opcional) Otimizar `public/team/*.png` para WebP (estão ~300–390 KB).
- [ ] (Opcional) Reativar o formulário via serviço (Web3Forms/Formspree) se quiser captar leads.
