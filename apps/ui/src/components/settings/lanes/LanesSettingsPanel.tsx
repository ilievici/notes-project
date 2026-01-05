import { useState, useMemo } from "react";
import { Trash2 } from "lucide-react";

import { useBoardStore } from "@/state/boardStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function LanesSettingsPanel() {
  const lanes = useBoardStore((s) => s.lanes);
  const notes = useBoardStore((s) => s.notes);
  const actions = useBoardStore((s) => s.actions);

  const [name, setName] = useState("");

  const sortedLanes = useMemo(
    () => [...lanes].sort((a, b) => a.order - b.order),
    [lanes],
  );

  const noteCountByLane = useMemo(() => {
    const map = new Map<string, number>();

    for (const note of notes) {
      if (note.isDeleted || note.status !== "active") continue;

      map.set(note.laneId, (map.get(note.laneId) ?? 0) + 1);
    }

    return map;
  }, [notes]);

  const addLane = () => {
    const value = name.trim();
    if (!value) return;

    actions.addLane(value);
    setName("");
  };

  return (
    <div>
      {/* Add lane */}
      <div className="mb-4 flex gap-2">
        <Input
          placeholder="New lane name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addLane()}
        />
        <Button onClick={addLane}>Add</Button>
      </div>

      {/* Lanes table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead className="w-24">Order</TableHead>
            <TableHead className="w-16 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {sortedLanes.map((lane) => {
            const noteCount = noteCountByLane.get(lane.id) ?? 0;
            const canDelete = noteCount === 0;

            return (
              <TableRow key={lane.id}>
                <TableCell>{lane.name}</TableCell>
                <TableCell>{lane.order}</TableCell>

                <TableCell className="text-right">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span>
                          {/* span wrapper keeps tooltip working when disabled */}
                          <Button
                            size="icon"
                            variant="ghost"
                            disabled={!canDelete}
                            className={[
                              canDelete
                                ? "text-destructive hover:text-destructive"
                                : "text-muted-foreground",
                            ].join(" ")}
                            onClick={async () => {
                              if (!canDelete) return;

                              const res = await actions.deleteLane(lane.id);
                              if (!res.ok) {
                                alert(res.reason);
                              }
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </span>
                      </TooltipTrigger>

                      <TooltipContent>
                        {canDelete
                          ? "Delete lane"
                          : "Cannot delete lane with active notes"}
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
              </TableRow>
            );
          })}

          {sortedLanes.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={3}
                className="text-center text-muted-foreground"
              >
                No lanes configured
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
