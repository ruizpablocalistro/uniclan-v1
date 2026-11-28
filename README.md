# Grupo Uniclan — Site Institucional

Site institucional em **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS** e **Framer Motion**.

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Validação de Produção

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy na Vercel

1. Importe este repositório na Vercel (`Framework Preset: Next.js`).
2. Configure as variáveis de ambiente opcionais conforme [.env.example](./.env.example):
   - `NEXT_PUBLIC_SITE_URL`: URL final de produção (ex.: `https://www.grupouniclan.com.br`)
   - `NEXT_PUBLIC_WHATSAPP_CENTRAL` e `NEXT_PUBLIC_WHATSAPP_*` por unidade
   - `LEADS_WEBHOOK_URL`: endpoint opcional para recebimento dos leads de `/api/leads`
   - `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`: tags de analytics opcionais
3. Clique em **Deploy**.
