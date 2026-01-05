import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useBoardStore } from "@/state/boardStore";

export function AddLaneButton() {
  const addLane = useBoardStore((s) => s.actions.addLane);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;

    addLane(trimmed);
    setName("");
    setOpen(false);
  };

  if (!open) {
    return (
      <Button
        variant="outline"
        className="w-72 shrink-0"
        onClick={() => setOpen(true)}
      >
        + Add lane
      </Button>
    );
  }

  return (
    <div className="w-72 shrink-0 rounded-md border border-border p-3">
      <Input
        autoFocus
        placeholder="Lane name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") submit();
          if (e.key === "Escape") setOpen(false);
        }}
      />
      <div className="mt-2 flex justify-end gap-2">
        <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
          Cancel
        </Button>
        <Button size="sm" onClick={submit}>
          Add
        </Button>
      </div>
    </div>
  );
}
