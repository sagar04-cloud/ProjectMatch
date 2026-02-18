# Ideas Meet Investments - The Tinder for Student Innovation

A premium, swipe-based platform connecting student innovators with mentors, investors, and collaborators.

## 🚀 Features

- **Swipe Interface**: Intuitive Tinder-like cards for browsing projects.
- **Rich Aesthetics**: Glassmorphism, dark mode, and fluid animations.
- **AI-Powered**: Smart analysis of project ideas (Simulated).
- **Matchmaking**: Real-time connection feedback (Simulated).
- **Responsive**: Fully optimized for mobile and desktop.

## 🛠️ Technology Stack

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion
- **Backend**: Node.js (via Next.js API Routes), Mongoose
- **Database**: MongoDB (Connection ready in `src/lib/db.ts`)
- **Icons**: Lucide React

## 📦 Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment variables:
    - Create a `.env.local` file.
    - Add `MONGODB_URI=your_mongodb_connection_string`.
4.  Run the development server:
    ```bash
    npm run dev
    ```

## 📱 How to Use

1.  **Explore**: Head to `/explore` to start swiping on projects.
    - Right = Like / Match
    - Left = Pass
2.  **Submit**: Go to `/submit` to pitch your own idea.
3.  **Matches**: Check your successful connections in the Matches tab.

## 🎨 Design Philosophy

Built with a focus on "Wow Factor" using deep gradients, subtle glows, and interactive micro-animations to engage users immediately.
