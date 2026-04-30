# ⚡ Iron Forge

![Project Status](https://img.shields.io/badge/Status-Active-success)
![Tech Stack](https://img.shields.io/badge/Tech-React%20%7C%20TypeScript%20%7C%20Tailwind-blue)

Iron Forge is a modern, full-stack web application designed for training management, scheduling, and social accountability. Built with a robust monorepo architecture, it provides a seamless and interactive experience for tracking fitness routines and managing workout attendances.

## 🚀 Features

- **Dynamic Dashboard:** Real-time visualization of training schedules and available slots.
- **One-Click RSVP:** Quick and intuitive class scheduling and attendance confirmation.
- **Modern UI/UX:** Fully responsive, accessible, and sleek interface built with Tailwind CSS and Radix UI components.
- **Secure Architecture:** Monorepo structure separating frontend artifacts from the API server and database schemas.

## 🛠️ Tech Stack

**Frontend:**
- React
- Vite
- TypeScript
- Tailwind CSS
- UI Components (shadcn/ui)

**Backend & Database:**
- Node.js API Server
- TypeScript
- Relational Database structure (`lib/db/schema`)

## 📁 Project Structure

This project uses a monorepo setup managed via `pnpm-workspace`.

```text
📦 Iron-Forge-App
 ┣ 📂 artifacts
 ┃ ┣ 📂 iron-forge (React Frontend Application)
 ┃ ┗ 📂 api-server (Backend Server & Routes)
 ┣ 📂 lib
 ┃ ┗ 📂 db (Database schemas and connection)
 ┣ 📜 pnpm-workspace.yaml
 ┗ 📜 package.json
