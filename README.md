# 🍅 Simple Pomodoro Timer

A modern, minimalist, and lightweight Pomodoro application built with the latest **React 19**, **TypeScript**, and **Tailwind CSS v4**. Designed to help developers maintain focus using an optimized productivity workflow.

## ✨ Features

- **Dynamic Themes:** Seamless UI transitions between Focus, Short Break, and Long Break using dynamic Tailwind v4 classes.
- **Session Automation:** Smart state logic to handle transitions between work and rest periods.
- **Smart Repetition:** Tracks progress and automatically triggers a Long Break after every 4th focus session.
- **Persistent Data:** Repetition count is preserved using `localStorage` (Lazy Initialization pattern).
- **Browser Notifications:** Integrated alerts and alarm sounds to keep you on track.
- **Modern Performance:** Built with Vite 7 and SWC for lightning-fast development and builds.
- **Responsive & Accessible:** Fully responsive design with optimized `tabular-nums` for timer stability.

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 7](https://vitejs.dev/) (with SWC)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Utilities:** `clsx` & `tailwind-merge` for robust class management.
- **Language:** TypeScript 5.x

## 🚀 Getting Started

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/yourusername/pomodoro-app.git](https://github.com/yourusername/pomodoro-app.git)
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

4.  **Build for production:**
    ```bash
    npm run build
    ```

## 📂 Project Structure

- `src/constants/`: Contains `pomoSession` data and theme color mappings.
- `src/lib/`: Core utilities including the `cn` helper for Tailwind.
- `src/components/`: External logic for notifications and audio.
- `App.tsx`: Main logic featuring optimized `useCallback` and `useEffect` hooks.

## 💡 Engineering Highlights

This project demonstrates several advanced React patterns:

- **Lazy State Initialization:** Efficiently reading from `localStorage` only on the initial mount.
- **Derived State:** Minimizing state redundancy by calculating values from constants.
- **Side Effect Management:** Precise control over `setInterval` and browser APIs.
- **Clean Code:** Modular architecture and organized folder structure following industry standards.

---

Built for performance and focus.
