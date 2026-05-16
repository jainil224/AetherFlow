# 🌌 AetherFlow | 3D Space Landing Page

A premium, high-end landing page built with React, Vite, and Tailwind CSS. This project features a sophisticated 3D visual effect using video masking and seamless looping animations to create an immersive user experience.

![GHBanner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

## ✨ Features

- **Cinematic 3D Visuals**: Utilizes `mix-blend-screen` video overlays to create a depth effect where typography interacts with 3D elements.
- **Dynamic Video Loop**: Custom logic to play video forward and then in reverse, creating a seamless "breathing" animation.
- **Premium Typography**: Large, bold headings with custom kerning and italic styles for a modern aesthetic.
- **Smooth Animations**: Powered by Framer Motion for elegant entrance transitions and interactive hover states.
- **Responsive Design**: Optimized for large displays while maintaining accessibility.
- **Glassmorphism & Gradients**: Modern UI elements with subtle blurs and vibrant indigo/purple gradients.

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI Integration**: [Google Gemini SDK](https://ai.google.dev/) (Ready for expansion)

## 🛠️ Getting Started

### Prerequisites

- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd 3D-space--main
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env.local` file in the root directory and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

## 📂 Project Structure

```text
├── src/
│   ├── App.tsx          # Main landing page component & animation logic
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles & Tailwind imports
├── public/              # Static assets
├── vite.config.ts       # Vite configuration
└── package.json         # Project dependencies & scripts
```

## 📜 Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the project for production.
- `npm run preview`: Locally preview the production build.
- `npm run lint`: Run TypeScript type checking.

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request if you'd like to improve the design or add new features.

---

<p align="center">
  Built with ❤️ for the future of AI interfaces.
</p>
