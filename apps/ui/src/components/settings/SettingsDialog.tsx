import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { LanesSettingsPanel } from "./lanes/LanesSettingsPanel";
import { TagsSettingsPanel } from "./tags/TagsSettingsPanel";

type SettingsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const [section, setSection] = useState<"lanes" | "tags">("lanes");

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) {
          setSection("lanes");
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent className="flex h-[600px] w-[900px] max-w-none flex-col">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Configure how notes are organized.
          </DialogDescription>
        </DialogHeader>

        {/* Body */}
        <div className="mt-4 flex flex-1 items-start gap-6 overflow-hidden">
          {/* Navigation */}
          <NavigationMenu
            orientation="vertical"
            className="w-40 shrink-0 self-start"
          >
            <NavigationMenuList className="flex flex-col items-start gap-1">
              <NavigationMenuItem>
                <button
                  className={[
                    "w-full rounded px-2 py-1 text-left text-sm",
                    section === "lanes" ? "bg-accent" : "hover:bg-accent/50",
                  ].join(" ")}
                  onClick={() => setSection("lanes")}
                >
                  Lanes
                </button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <button
                  className={[
                    "w-full rounded px-2 py-1 text-left text-sm",
                    section === "tags" ? "bg-accent" : "hover:bg-accent/50",
                  ].join(" ")}
                  onClick={() => setSection("tags")}
                >
                  Tags
                </button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Content */}
          <div className="flex-1 overflow-y-auto pr-2">
            {section === "lanes" && <LanesSettingsPanel />}
            {section === "tags" && <TagsSettingsPanel />}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
