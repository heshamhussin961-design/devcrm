# 🚀 DevCRM - Real Estate Business Management System

[![Bilingual](https://img.shields.io/badge/Language-English%20%2F%20Arabic-blue.svg)](#)
[![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20TS%20%7C%20Vite%20%7C%20Tailwind-green.svg)](#)

**DevCRM** is a powerful, modern, and high-performance Customer Relationship Management (CRM) system specifically tailored for the Real Estate industry. Built with a focus on speed, aesthetics, and user experience, it offers a seamless bilingual interface (Arabic & English) to manage clients, properties, and sales pipelines efficiently.

---

## 🌟 Key Features

### 📊 Comprehensive Dashboard
- **Real-time Statistics**: Monitor total clients, active properties, and open tickets at a glance.
- **Interactive Charts**: Visual representation of monthly progress and project status using `Recharts`.
- **Quick Actions**: Streamlined workflow to add clients or properties directly from the home screen.

### 👥 Client & Pipeline Management
- **Pipeline Board**: Manage leads through stages: *New Lead*, *Contacted*, *Meeting*, *Offer*, and *Sold*.
- **Property Match Assistant**: Advanced tools to match client preferences with available inventory.
- **Detailed Profiles**: Store comprehensive client data, communication history, and assigned tasks.

### 🏠 Property Inventory (Projects)
- **Visual Inventory**: Manage properties using Kanban boards or structured lists.
- **Detailed Tracking**: Monitor budget, progress, and deadlines for each property project.
- **Team Assignment**: Assign specific team members to property projects.

### 📅 Follow-ups & Tasks
- **Task Tracking**: Assign tasks with priority levels (High, Medium, Low).
- **Assignees & Deadlines**: Ensure accountability with assigned team members and due dates.

### 👥 Team Collaboration
- **Role-Based Access**: Specialized interfaces for Admin and Agents.
- **Interactive Team List**: Monitor team status (Online/Offline) and their assigned workload.

### 🎫 Support Ticket System
- **Ticket Categories**: Manage bugs, feature requests, and general questions.
- **Status Workflow**: Track tickets from *Open* to *Resolved*.

---

## 🛠️ Technology Stack

- **Frontend**: [React 18](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **State Management**: React Context API
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

---

## 🌍 Bilingual Support (التحدث باللغة العربية)

DevCRM looks beautiful in both **Left-to-Right (LTR)** and **Right-to-Left (RTL)** layouts. The system dynamically adjusts its layout, fonts, and icons based on the chosen language.

- **العربية**: واجهة مستخدم كاملة تدعم اللغة العربية مع اتجاه RTL.
- **English**: Full English support with modern typography.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/heshamhussin961-design/devcrm.git
   cd devcrm
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📁 Project Structure

```text
src/
├── components/     # UI Components (dashboard, clients, layout, etc.)
├── context/        # State Management (Language, App context)
├── data/           # Static data and translations
├── hooks/          # Custom React hooks
├── lib/            # Utility functions and library configs
├── App.tsx         # Main application entry
└── main.tsx        # React DOM rendering
```

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

### Developed with ❤️ by [Hussein](https://github.com/heshamhussin961-design)
