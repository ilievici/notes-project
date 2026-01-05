import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { NoteCard } from "@/components/notes/NoteCard";
import type { LaneResponse as Lane } from "@/api/generated/models/LaneResponse";
import type { NoteResponse as Note } from "@/api/generated/models/NoteResponse";

type LaneColumnProps = {
  lane: Lane;
  notes: Note[];
  onNoteClick: (noteId: string) => void;
  disableDnD?: boolean;
};

export function LaneColumn({
  lane,
  notes,
  onNoteClick,
  disableDnD = false,
}: LaneColumnProps) {
  const sortedNotes = [...notes].sort((a, b) => a.position - b.position);

  /**
   * Lane-level droppable.
   * Required so notes can be dropped into empty lanes.
   */
  const { setNodeRef, isOver } = useDroppable({
    id: `lane:${lane.id}`,
    disabled: disableDnD,
    data: {
      type: "lane",
      laneId: lane.id,
    },
  });

  return (
    <div className="flex h-full w-72 shrink-0 flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">{lane.name}</h3>
        <span className="text-xs text-muted-foreground">
          {sortedNotes.length}
        </span>
      </div>

      {/* Body */}
      <div
        ref={disableDnD ? undefined : setNodeRef}
        className={[
          "flex flex-1 flex-col gap-3 rounded-md p-2 transition-colors",
          "min-h-[260px]",
          !disableDnD && isOver ? "bg-accent/40" : "bg-transparent",
        ].join(" ")}
      >
        {/* Empty lane */}
        {sortedNotes.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
            {disableDnD ? "No notes" : "Drop here"}
          </div>
        )}

        {/* Notes */}
        {disableDnD ? (
          sortedNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onClick={() => onNoteClick(note.id)}
            />
          ))
        ) : (
          <SortableContext
            items={sortedNotes.map((n) => n.id)}
            strategy={verticalListSortingStrategy}
          >
            {sortedNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onClick={() => onNoteClick(note.id)}
              />
            ))}
          </SortableContext>
        )}
      </div>
    </div>
  );
}
