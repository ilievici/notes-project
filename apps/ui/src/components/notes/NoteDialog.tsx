import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter as AlertFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { MoreVertical } from "lucide-react";
import { useBoardStore } from "@/state/boardStore";

export function NoteDialog() {
  const ui = useBoardStore((s) => s.ui);
  const notes = useBoardStore((s) => s.notes);
  const actions = useBoardStore((s) => s.actions);

  const selectedNote = useMemo(() => {
    if (ui.mode === "create") return null;
    if (!ui.selectedNoteId) return null;
    return notes.find((n) => n.id === ui.selectedNoteId) ?? null;
  }, [notes, ui.mode, ui.selectedNoteId]);

  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  useEffect(() => {
    if (!ui.isNoteDialogOpen) return;

    if (ui.mode === "edit" && selectedNote) {
      queueMicrotask(() => {
        setContent(selectedNote.content);
        setTags(selectedNote.tags);
        setNewTag("");
      });
      return;
    }

    // create mode defaults
    queueMicrotask(() => {
      setContent("");
      setTags([]);
      setNewTag("");
    });
  }, [ui.isNoteDialogOpen, ui.mode, selectedNote]);

  const canSave = content.trim().length > 0;

  const addTag = () => {
    const t = newTag.trim();
    if (!t) return;

    const normalized = t.toLowerCase();
    setTags(Array.from(new Set([...tags, normalized])));
    setNewTag("");
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const save = () => {
    if (!canSave) return;

    if (ui.mode === "create") {
      actions.createNote({
        content: content.trim(),
        tags,
      });
      actions.closeNoteDialog();
      return;
    }

    if (ui.mode === "edit" && selectedNote) {
      actions.updateNote(selectedNote.id, {
        content: content.trim(),
        tags,
      });
      actions.closeNoteDialog();
    }
  };

  const archive = () => {
    if (!selectedNote) return;
    actions.archiveNote(selectedNote.id);
    actions.closeNoteDialog();
  };

  const closeIt = () => {
    if (!selectedNote) return;
    actions.closeNote(selectedNote.id);
    actions.closeNoteDialog();
  };

  const softDelete = () => {
    if (!selectedNote) return;
    actions.softDeleteNote(selectedNote.id);
    actions.closeNoteDialog();
  };

  return (
    <Dialog
      open={ui.isNoteDialogOpen}
      onOpenChange={(open) => (open ? null : actions.closeNoteDialog())}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {ui.mode === "create" ? "Add note" : "Edit note"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write something..."
            rows={6}
          />

          <div className="grid gap-2">
            <div className="text-xs text-muted-foreground">Tags</div>

            <div className="flex gap-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add tag and press Enter"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag();
                  }
                }}
              />
              <Button type="button" variant="secondary" onClick={addTag}>
                Add
              </Button>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => removeTag(tag)}
                    aria-label={`Remove tag ${tag}`}
                  >
                    <Badge variant="secondary">{tag}</Badge>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="flex items-center gap-2">
          <Button variant="outline" onClick={actions.closeNoteDialog}>
            Cancel
          </Button>

          <Button onClick={save} disabled={!canSave}>
            Save
          </Button>

          {selectedNote?.status === "archived" && (
            <Button onClick={() => actions.restoreNote(selectedNote.id)}>
              Restore
            </Button>
          )}

          {ui.mode === "edit" && selectedNote && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="icon" variant="ghost">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={closeIt}>
                  Mark closed
                </DropdownMenuItem>
                <DropdownMenuItem onClick={archive}>Archive</DropdownMenuItem>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                      Delete
                    </DropdownMenuItem>
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete note?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This is a soft delete.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={softDelete}>
                        Delete
                      </AlertDialogAction>
                    </AlertFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
