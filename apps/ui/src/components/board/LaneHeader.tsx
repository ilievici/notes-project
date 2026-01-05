import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { DeleteLaneDialog } from "./DeleteLaneDialog";

type LaneHeaderProps = {
  laneId: string;
  laneName: string;
  count: number;
};

export function LaneHeader({ laneId, laneName, count }: LaneHeaderProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">{laneName}</h3>
        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground">{count}</span>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setDeleteOpen(true)}>
                Delete lane
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <DeleteLaneDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        laneId={laneId}
        laneName={laneName}
      />
    </>
  );
}
