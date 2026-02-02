# Notion CRM

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind">
  <img src="https://img.shields.io/badge/Prisma-5.0-2D3748?style=flat-square&logo=prisma" alt="Prisma">
  <img src="https://img.shields.io/badge/status-in%20development-orange?style=flat-square" alt="Status">
</p>

<p align="center">
  <b>A modern, Notion-inspired CRM for managing your business relationships</b>
</p>

---

> ⚠️ **Early Development** — This project is actively being developed. Features are being added regularly, and the codebase is subject to significant changes. Stay tuned for updates!

---

## Features

| Module | Status | Description |
|--------|--------|-------------|
| Dashboard | In Progress | Overview of your business metrics and activity |
| Clients | In Progress | Manage your client relationships and contacts |
| Projects | Planned | Track and organize your projects |
| Proposals | Planned | Create and send professional proposals |
| Invoices | Planned | Generate and manage invoices |
| Analytics | In Progress | Visualize your business data with charts |

---

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Database:** [Prisma](https://prisma.io/) + PostgreSQL
- **Authentication:** [NextAuth.js](https://next-auth.js.org/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Data Fetching:** [TanStack Query](https://tanstack.com/query)
- **UI Components:** [Radix UI](https://www.radix-ui.com/)
- **Charts:** [Recharts](https://recharts.org/)
- **Rich Text:** [TipTap](https://tiptap.dev/)

---

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd notion-crm
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your database URL and authentication credentials.

4. **Initialize the database**
   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

---

## Development Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

---

## Roadmap

### Current Sprint
- [x] Project scaffolding and setup
- [x] Database schema with Prisma
- [x] Authentication with NextAuth
- [ ] Dashboard layout and navigation
- [ ] Client management CRUD
- [ ] Basic analytics charts

### Upcoming Features
- [ ] Project management module
- [ ] Proposal generator with templates
- [ ] Invoice generation and PDF export
- [ ] Email notifications
- [ ] Calendar integration
- [ ] API for third-party integrations

---

## Contributing

This is a personal project in active development. Contributions, suggestions, and feedback are welcome! Feel free to open an issue or submit a pull request.

---

## License

This project is licensed under the CUSTOM MADE License.

---

<p align="center">
  Built with ❤️ and ☕
</p>
