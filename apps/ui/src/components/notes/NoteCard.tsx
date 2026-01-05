import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { NoteResponse as Note } from "@/api/generated/models/NoteResponse";

type NoteCardProps = {
  note: Note;
  onClick: () => void;
};

export function NoteCard({ note, onClick }: NoteCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: note.id,
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={[
        "cursor-pointer p-3",
        isDragging ? "opacity-60" : "hover:bg-accent",
      ].join(" ")}
      onClick={isDragging ? undefined : onClick}
      {...attributes}
      {...listeners}
    >
      <p className="mb-2 text-sm">{note.content}</p>

      {note.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {note.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </Card>
  );
}
