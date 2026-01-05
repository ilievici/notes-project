import { LanesService } from "@/api/generated/services/LanesService";
import { NotesService } from "@/api/generated/services/NotesService";

import type { NoteResponse as Note } from "@/api/generated/models/NoteResponse";

export const boardApi = {
  getLanes: () => LanesService.getAllLanes(),

  createLane: (name: string) => LanesService.createLane({ name }),

  deleteLane: (laneId: string) => LanesService.deleteLane(laneId),
  getNotes: () => NotesService.getAllNotes(),

  createNote: (data: { content: string; tags: string[] }) =>
    NotesService.createNote({
      content: data.content,
      tags: data.tags,
    }),

  updateNote: (id: string, patch: Partial<Note>) =>
    NotesService.updateNote(id, patch),
};
