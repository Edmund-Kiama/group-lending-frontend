# Group Lending Frontend

[![Vue.js](https://img.shields.io/badge/Vue.js-3.4-green)](https://vuejs.org)
[![Vite](https://img.shields.io/badge/Vite-5.0-black.svg)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-blue.svg)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Table of Contents

- [Group Lending Frontend](#group-lending-frontend)
  - [Table of Contents](#table-of-contents)
  - [🎯 Problem Solved](#-problem-solved)
  - [✨ Features](#-features)
  - [🔧 Tech Stack](#-tech-stack)
  - [🚀 Quick Start](#-quick-start)
  - [🤝 Contributing](#-contributing)
  - [📁 Project Folder Structure](#-project-folder-structure)
  - [📄 License](#-license)

## 🎯 Problem Solved

The Group Lending Frontend addresses key engineering challenges in **community lending platforms**:

- **Coordination**: Group formation, member invites, meetings, and democratic elections/voting.
- **Real-time Interaction**: Chats, notifications for seamless collaboration.
- **Scalability & Security**: Handle growing user bases with protected sensitive data (e.g., profiles, votes).

## ✨ Features

- 👥 User/Group Management (CRUD)
- 🗳️ Elections & Voting System
- 💬 Real-time Chat & Messages
- 🔔 Push Notifications
- 📅 Group Meetings & Scheduling
- 📱 Responsive Design
- 🔐 Role-based Access (User/Super Admin)
- 🖼️ Profile/Image Uploads

## 🔧 Tech Stack

| Category     | Technologies                       |
| ------------ | ---------------------------------- |
| **Core**     | Vue 3 (Composition), TypeScript 5  |
| **Build**    | Vite 5, esbuild                    |
| **State**    | Pinia, Vue Router                  |
| **UI/Style** | Tailwind CSS, shadcn/ui components |
| **API**      | Axios, Custom Hooks                |
| **DevTools** | ESLint, Prettier, Husky            |

## 🚀 Quick Start

```bash
# Clone & Navigate
git clone <repo> group-lending
cd frontend

# Install
npm install

# Dev Server (localhost:5173)
npm run dev

# Build
npm run build
# Preview: npm run preview
```

**Note**: Backend required - see `../backend/README.md` for setup before running frontend.

## 🤝 Contributing

Run `npm run dev` to start the development server at http://localhost:5173.

## 📁 Project Folder Structure

```
frontend/
├── public/
│   ├── favicon.ico
│   └── group.jpeg
│   └── user.jpeg
├── src/
│   ├── assets/
│   │   ├── logo.svg
│   │   └── main.css
│   ├── components/
│   │   ├── icons/
│   │   ├── pages/
│   │   └── ui/
│   ├── helper/
│   │   └── index.ts
│   ├── lib/
│   │   ├── apis/
│   │   ├── typings/
│   │   └── mockData.ts
│   ├── router/
│   │   └── index.ts
│   ├── stores/
│   │   ├── auth.store.ts
│   │   └── theme.store.ts
│   │   └── ... (election, group, chat, etc.)
│   ├── views/
│   │   ├── auth/
│   │   └── nav/
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── ... (eslint, prettier configs)
```

## 📄 License

MIT License – see [LICENSE](LICENSE).
