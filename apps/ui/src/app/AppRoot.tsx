import { useEffect, useState } from "react";

const getInitialTheme = (): "dark" | "light" => {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
};

export function AppRoot({ children }: { children: React.ReactNode }) {
  const [theme] = useState<"dark" | "light">(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Page content container */}
      <main className="px-4 py-6">{children}</main>
    </div>
  );
}
