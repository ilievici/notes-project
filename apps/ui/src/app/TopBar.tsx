import { useEffect, useState } from "react";
import { Plus, Settings, Archive, Sun, Moon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SettingsDialog } from "@/components/settings/SettingsDialog";
import { useBoardStore } from "@/state/boardStore";

type TopBarProps = {
  onAddNote: () => void;
  disabled?: boolean;
};

const getInitialTheme = (): "dark" | "light" => {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
};

export function TopBar({ onAddNote, disabled }: TopBarProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(getInitialTheme);

  const showArchived = useBoardStore((s) => s.ui.showArchived);
  const toggleArchivedView = useBoardStore((s) => s.actions.toggleArchivedView);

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
    <>
      <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
        {/* Left */}
        <button
          type="button"
          onClick={() => {
            if (showArchived) toggleArchivedView();
          }}
          className="flex items-center gap-2 rounded-md px-1 hover:bg-accent"
          aria-label="Go to active notes"
        >
          <img src="/plan.svg" alt="Plan" className="h-6 w-6" />
          <span className="text-lg font-semibold">Notes</span>
        </button>

        {/* Right */}
        <div className="flex items-center gap-2">
          {!disabled && (
            <Button
              size="sm"
              variant={showArchived ? "secondary" : "ghost"}
              onClick={toggleArchivedView}
            >
              <Archive className="mr-2 h-4 w-4" />
              {showArchived ? "Viewing archived" : "View archived"}
            </Button>
          )}

          {!showArchived && !disabled && (
            <Button size="sm" onClick={onAddNote}>
              <Plus className="mr-2 h-4 w-4" />
              Add note
            </Button>
          )}

          {/* Theme toggle */}
          <div className="flex items-center gap-1">
            <Switch
              checked={theme === "dark"}
              onCheckedChange={() =>
                setTheme((t) => (t === "dark" ? "light" : "dark"))
              }
            />
            {theme === "dark" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </div>

          <Button
            size="icon"
            variant="ghost"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open settings"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
    </>
  );
}
