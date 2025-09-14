# 🚀 AI Agents Suite - VS Code Setup Instructions

## 📋 Prerequisites
- **Node.js 18+** installed
- **VS Code** editor
- **Git** for version control

## 🛠️ Step-by-Step Setup

### 1. Create Project Directory
```bash
mkdir ai-agents-suite
cd ai-agents-suite
```

### 2. Initialize Vite React TypeScript Project
```bash
npm create vite@latest . -- --template react-ts
```

### 3. Install Dependencies
```bash
# Install all required dependencies
npm install

# Install additional packages
npm install react-router-dom framer-motion lucide-react sonner
npm install @radix-ui/react-avatar @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-label @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slot @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-tooltip
npm install class-variance-authority clsx tailwind-merge tailwindcss-animate

# Install dev dependencies
npm install -D tailwindcss postcss autoprefixer
```

### 4. Initialize Tailwind CSS
```bash
npx tailwindcss init -p
```

### 5. Setup Shadcn/UI
```bash
npx shadcn-ui@latest init
```

When prompted:
- **Style:** Default
- **Base color:** Slate
- **CSS variables:** Yes

### 6. Add Required Shadcn/UI Components
```bash
npx shadcn-ui@latest add avatar badge button card dropdown-menu input label scroll-area select separator tabs textarea toast tooltip
```

### 7. Copy Source Files
Replace the default files with the provided source code:

- Copy `src/App.tsx`
- Copy `src/index.css`
- Copy `tailwind.config.ts`
- Copy all files from `src/components/`
- Copy all files from `src/contexts/`
- Copy all files from `src/pages/`
- Copy `src/lib/utils.ts` (already created)

## 📁 Final Project Structure
```
ai-agents-suite/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/              # Auto-generated Shadcn/UI components
│   │   └── Navbar.tsx
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   ├── AgentChat.tsx
│   │   ├── Dashboard.tsx
│   │   ├── HomePage.tsx
│   │   └── Login.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── components.json
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🏃‍♂️ Run the Project

### Start Development Server
```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎯 Features Available

✅ **4 AI Agents**: Coding Expert, Medicine Expert, Creative Expert, General Assistant
✅ **ChatGPT-like Interface**: Real-time streaming responses
✅ **Responsive Design**: Mobile, tablet, desktop optimized
✅ **Dark/Light Theme**: Toggle with persistence
✅ **Authentication**: Mock system (any email/password works)
✅ **Professional UI**: Modern design with smooth animations

## 🔧 VS Code Extensions (Recommended)

Install these extensions for the best development experience:

```bash
# Essential extensions
code --install-extension bradlc.vscode-tailwindcss
code --install-extension ms-vscode.vscode-typescript-next
code --install-extension esbenp.prettier-vscode
code --install-extension ms-vscode.vscode-eslint
```

Or manually install:
- **Tailwind CSS IntelliSense**
- **TypeScript and JavaScript Language Features**
- **Prettier - Code formatter**
- **ESLint**
- **Auto Rename Tag**
- **Bracket Pair Colorizer**

## 🎉 You're Ready!

Your AI Agents Suite is now ready to run in VS Code. The application features:

- **Intelligent AI agents** that provide comprehensive solutions
- **Professional chat interface** similar to ChatGPT
- **Fully responsive design** that works on all devices
- **Modern React architecture** with TypeScript
- **Production-ready code** optimized for performance

Navigate to different agents and test the intelligent responses!

## 🚀 Deploy When Ready

Use the `DEPLOYMENT.md` guide to deploy your application to Vercel, Netlify, or other platforms when you're ready to go live.