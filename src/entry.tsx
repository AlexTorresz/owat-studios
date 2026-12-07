import { createRoot } from "react-dom/client";
import logo from "./assets/horizontal-logo.svg";
import "./index.css";

const showComingSoon =
  import.meta.env.PROD && import.meta.env.VITE_VERCEL_ENV !== "preview";

if (showComingSoon) {
  createRoot(document.getElementById("root")!).render(
    <main className="grid min-h-svh place-items-center bg-(--color-bg) bg-size-[48px_48px] bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] px-6 py-12 text-center">
      <div className="w-full max-w-xl border border-(--border-color) bg-(--color-bg-deep) px-6 py-14 sm:px-12 sm:py-20">
        <img src={logo} alt="O’Wat Studios" className="mx-auto mb-9 w-36" />
        <h1 className="font-(family-name:--type-title) text-5xl font-bold tracking-tight text-(--color-accent) sm:text-7xl">
          Em breve
        </h1>
        <p className="mt-5 text-sm text-(--color-text-secondary) sm:text-base">
          Estamos preparando o portfólio da O’Wat Studios.
        </p>
      </div>
    </main>,
  );
} else {
  void import("./main");
}
