import { create } from "zustand";
import { boardApi } from "@/api/boardApi";
import type { LaneResponse as Lane } from "@/api/generated/models/LaneResponse";
import type { NoteResponse as Note } from "@/api/generated/models/NoteResponse";

type BoardState = {
  lanes: Lane[];
  notes: Note[];
  isLoading: boolean;

  ui: {
    isNoteDialogOpen: boolean;
    selectedNoteId: string | null;
    mode: "create" | "edit";
    showArchived: boolean;
    isSettingsOpen: boolean;
  };

  actions: {
    /* bootstrap */
    loadBoard: () => Promise<void>;

    /* ui */
    startCreateNote: () => void;
    openNote: (noteId: string) => void;
    closeNoteDialog: () => void;
    toggleArchivedView: () => void;
    openSettings: () => void;
    closeSettings: () => void;

    /* notes */
    createNote: (data: { content: string; tags: string[] }) => Promise<void>;
    updateNote: (
      noteId: string,
      patch: Partial<Pick<Note, "content" | "tags" | "status" | "laneId">>,
    ) => Promise<void>;
    moveNote: (noteId: string, toLaneId: string, toIndex: number) => void;

    archiveNote: (noteId: string) => Promise<void>;
    closeNote: (noteId: string) => Promise<void>;
    restoreNote: (noteId: string) => Promise<void>;
    softDeleteNote: (noteId: string) => Promise<void>;

    /* lanes */
    addLane: (name: string) => Promise<void>;
    deleteLane: (laneId: string) => Promise<{ ok: boolean; reason?: string }>;
  };
};

/* ============================== Helpers ============================== */

const sortByOrder = (a: Lane, b: Lane) => a.order - b.order;
const sortByPosition = (a: Note, b: Note) => a.position - b.position;

const getFirstLane = (lanes: Lane[]) => [...lanes].sort(sortByOrder)[0];

/* ============================== Store ============================== */

export const useBoardStore = create<BoardState>((set, get) => ({
  lanes: [],
  notes: [],
  isLoading: true,

  ui: {
    isNoteDialogOpen: false,
    selectedNoteId: null,
    mode: "edit",
    showArchived: false,
    isSettingsOpen: false,
  },

  actions: {
    loadBoard: async () => {
      set({ isLoading: true });

      try {
        const [lanes, notes] = await Promise.all([
          boardApi.getLanes(),
          boardApi.getNotes(),
        ]);

        set({ lanes, notes, isLoading: false });
      } catch (err) {
        console.error("Failed to load board", err);
        set({ isLoading: false });
      }
    },

    openSettings: () =>
      set((s) => ({
        ui: { ...s.ui, isSettingsOpen: true },
      })),

    closeSettings: () =>
      set((s) => ({
        ui: { ...s.ui, isSettingsOpen: false },
      })),

    startCreateNote: () => {
      set((s) => ({
        ui: {
          ...s.ui,
          isNoteDialogOpen: true,
          selectedNoteId: null,
          mode: "create",
        },
      }));
    },

    openNote: (noteId) => {
      set((s) => ({
        ui: {
          ...s.ui,
          isNoteDialogOpen: true,
          selectedNoteId: noteId,
          mode: "edit",
        },
      }));
    },

    closeNoteDialog: () => {
      set((s) => ({
        ui: {
          ...s.ui,
          isNoteDialogOpen: false,
          selectedNoteId: null,
          mode: "edit",
        },
      }));
    },

    toggleArchivedView: () => {
      set((s) => ({
        ui: { ...s.ui, showArchived: !s.ui.showArchived },
      }));
    },

    /* -------------------------- Notes --------------------------- */

    createNote: async ({ content, tags }) => {
      const state = get();
      const lane = getFirstLane(state.lanes);
      if (!lane) return;

      const created = await boardApi.createNote({ content, tags });

      set((s) => ({
        notes: [...s.notes, created],
      }));
    },

    updateNote: async (noteId, patch) => {
      const updated = await boardApi.updateNote(noteId, patch);

      set((s) => ({
        notes: s.notes.map((n) => (n.id === noteId ? updated : n)),
      }));
    },

    moveNote: (noteId, toLaneId, toIndex) => {
      const state = get();
      const note = state.notes.find((n) => n.id === noteId);
      if (!note) return;

      const fromLaneId = note.laneId;

      const fromNotes = state.notes
        .filter(
          (n) =>
            n.laneId === fromLaneId &&
            !n.isDeleted &&
            n.status === "active" &&
            n.id !== noteId,
        )
        .sort(sortByPosition);

      const toNotes = state.notes
        .filter(
          (n) => n.laneId === toLaneId && !n.isDeleted && n.status === "active",
        )
        .sort(sortByPosition);

      const clampedIndex = Math.max(0, Math.min(toIndex, toNotes.length));

      set({
        notes: state.notes.map((n) => {
          if (n.id === noteId) {
            return {
              ...n,
              laneId: toLaneId,
              position: clampedIndex,
            };
          }

          if (n.laneId === fromLaneId) {
            const idx = fromNotes.findIndex((x) => x.id === n.id);
            return idx >= 0 ? { ...n, position: idx } : n;
          }

          if (n.laneId === toLaneId) {
            const idx = toNotes.findIndex((x) => x.id === n.id);
            return idx >= 0 ? { ...n, position: idx } : n;
          }

          return n;
        }),
      });
    },

    archiveNote: async (noteId) => {
      await boardApi.updateNote(noteId, { status: "archived" });
      await get().actions.loadBoard();
    },

    closeNote: async (noteId) => {
      await boardApi.updateNote(noteId, { status: "closed" });
      await get().actions.loadBoard();
    },

    restoreNote: async (noteId) => {
      const lane = getFirstLane(get().lanes);
      if (!lane) return;

      await boardApi.updateNote(noteId, {
        status: "active",
        laneId: lane.id,
      });

      await get().actions.loadBoard();
    },

    softDeleteNote: async (noteId) => {
      await boardApi.updateNote(noteId, { isDeleted: true });
      await get().actions.loadBoard();
    },

    /* -------------------------- Lanes --------------------------- */

    addLane: async (name) => {
      await boardApi.createLane(name);
      await get().actions.loadBoard();
    },

    deleteLane: async (laneId) => {
      try {
        await boardApi.deleteLane(laneId);
        await get().actions.loadBoard();
        return { ok: true };
      } catch {
        return { ok: false, reason: "Lane has active notes." };
      }
    },
  },
}));
