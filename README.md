<div align="center">

# ⚡ Iron Forge

**Site de personal trainer com agendamento de treinos e confirmação por e-mail.**

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)
![Drizzle](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)

![pnpm](https://img.shields.io/badge/monorepo-pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)
![OpenAPI](https://img.shields.io/badge/API-OpenAPI_+_Orval-6BA539?style=flat-square&logo=openapiinitiative&logoColor=white)
![Zod](https://img.shields.io/badge/validação-Zod-3E67B1?style=flat-square&logo=zod&logoColor=white)
![React Query](https://img.shields.io/badge/dados-TanStack_Query-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![Nodemailer](https://img.shields.io/badge/e--mail-Nodemailer-22B573?style=flat-square)

</div>

---

## ✨ O que faz

| | |
|---|---|
| 🏋️ **Página do treinador** | Apresentação, especialidades, números e planos (Presencial, Online, VIP) com animações |
| 📅 **Agendamento** | Formulário com nome, e-mail, data, hora, objetivo e experiência, validado com Zod |
| ✉️ **Confirmação por e-mail** | O servidor envia um e-mail de confirmação; se o envio falhar, o agendamento é salvo mesmo assim |
| 📊 **Painel** | Lista de agendamentos para o treinador |

## 🧱 Arquitetura

Monorepo com **pnpm workspaces**. O contrato da API é escrito em **OpenAPI** e o **Orval** gera dele o cliente React (TanStack Query) e os esquemas **Zod** usados no servidor, então front e back nunca saem de sincronia.

```
artifacts/
├── iron-forge/        front-end React + Vite (páginas Home, Agendar, Dashboard)
└── api-server/        API Express 5 (rotas de agendamentos, health, e-mail)
lib/
├── api-spec/          openapi.yaml + configuração do Orval
├── api-client-react/  cliente gerado (hooks do TanStack Query)
├── api-zod/           esquemas Zod gerados
└── db/                Drizzle ORM: conexão e tabela de agendamentos
```

## 🚀 Como rodar

```bash
git clone https://github.com/Barbosinha04/Iron-Forge-App.git
cd Iron-Forge-App
pnpm install
```

Variáveis de ambiente da API:

| Variável | Para quê |
|---|---|
| `DATABASE_URL` | Conexão com o banco usado pelo Drizzle |
| `EMAIL_USER` / `EMAIL_PASS` | Conta usada para enviar os e-mails de confirmação |

Depois, rode o servidor e o front-end com `pnpm --filter <pacote> run dev` nas pastas de `artifacts/`.
