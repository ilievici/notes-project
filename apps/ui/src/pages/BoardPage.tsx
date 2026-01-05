import { useEffect, useState } from "react";
import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  DragOverlay,
} from "@dnd-kit/core";

import { useBoardStore } from "@/state/boardStore";
import { TopBar } from "@/app/TopBar";
import { LaneColumn } from "@/components/board/LaneColumn";
import { NoteDialog } from "@/components/notes/NoteDialog";
import { NoteCard } from "@/components/notes/NoteCard";
import { Button } from "@/components/ui/button";
import { BoardSkeleton } from "@/components/helper/BoardSkeleton";

export default function BoardPage() {
  const lanes = useBoardStore((s) => s.lanes);
  const notes = useBoardStore((s) => s.notes);
  const isLoading = useBoardStore((s) => s.isLoading);
  const ui = useBoardStore((s) => s.ui);
  const actions = useBoardStore((s) => s.actions);

  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  useEffect(() => {
    if (lanes.length === 0) {
      actions.loadBoard();
    }
  }, [actions, lanes.length]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  const showArchived = ui.showArchived;

  const visibleNotes = notes.filter((n) =>
    showArchived
      ? !n.isDeleted && n.status === "archived"
      : !n.isDeleted && n.status === "active",
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const noteId = String(active.id);
    const overId = String(over.id);

    const note = notes.find((n) => n.id === noteId);
    if (!note) return;

    let targetLaneId: string | null = null;
    let targetIndex = 0;

    const overNote = visibleNotes.find((n) => n.id === overId);

    if (overNote) {
      targetLaneId = overNote.laneId;

      const laneNotes = visibleNotes
        .filter((n) => n.laneId === targetLaneId)
        .sort((a, b) => a.position - b.position);

      targetIndex = laneNotes.findIndex((n) => n.id === overNote.id);
    }

    if (overId.startsWith("lane:")) {
      targetLaneId = overId.replace("lane:", "");

      const laneNotes = visibleNotes
        .filter((n) => n.laneId === targetLaneId)
        .sort((a, b) => a.position - b.position);

      targetIndex = laneNotes.length;
    }

    if (!targetLaneId) return;

    // UI move (optimistic)
    actions.moveNote(noteId, targetLaneId, targetIndex);

    if (note.laneId !== targetLaneId) {
      actions.updateNote(noteId, { laneId: targetLaneId });
    }
  };

  /* Content (below TopBar) */
  let content: React.ReactNode;

  if (isLoading) {
    content = <BoardSkeleton />;
  } else if (lanes.length === 0) {
    content = (
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">No lanes configured.</p>
        <Button onClick={actions.openSettings}>Configure lanes</Button>
      </div>
    );
  } else if (!showArchived && visibleNotes.length === 0) {
    content = (
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">No notes yet.</p>
        <Button onClick={actions.startCreateNote}>Add your first note</Button>
      </div>
    );
  } else if (showArchived && visibleNotes.length === 0) {
    content = (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <p className="text-muted-foreground">
          You haven’t archived any notes yet.
        </p>
        <Button variant="secondary" onClick={actions.toggleArchivedView}>
          Back to active notes
        </Button>
      </div>
    );
  } else {
    const boardColumns = (
      <div className="flex flex-1 gap-4 overflow-x-auto pb-4">
        {lanes
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((lane) => (
            <LaneColumn
              key={lane.id}
              lane={lane}
              notes={visibleNotes
                .filter((n) => n.laneId === lane.id)
                .sort((a, b) => a.position - b.position)}
              onNoteClick={actions.openNote}
              disableDnD={showArchived}
            />
          ))}
      </div>
    );

    content = showArchived ? (
      boardColumns
    ) : (
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={(e) => setActiveNoteId(String(e.active.id))}
        onDragEnd={(e) => {
          handleDragEnd(e);
          setActiveNoteId(null);
        }}
        onDragCancel={() => setActiveNoteId(null)}
      >
        <DragOverlay>
          {activeNoteId && (
            <div className="w-72 scale-105 shadow-lg">
              <NoteCard
                note={visibleNotes.find((n) => n.id === activeNoteId)!}
                onClick={() => {}}
              />
            </div>
          )}
        </DragOverlay>

        {boardColumns}
      </DndContext>
    );
  }

  return (
    <div className="flex h-full flex-col gap-6">
      <TopBar
        onAddNote={actions.startCreateNote}
        disabled={lanes.length === 0}
      />

      {/* Content */}
      {content}

      {ui.isNoteDialogOpen && <NoteDialog />}
    </div>
  );
}
