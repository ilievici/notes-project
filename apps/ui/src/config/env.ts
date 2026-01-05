export type RuntimeEnv = {
  // API configuration
  API_BASE_URL: string;
  API_HEADER_NAME: string | null;
  API_KEY: string | null;

  // Board skeleton configuration
  BOARD_SKELETON_LANES: number;
  BOARD_SKELETON_CARDS_PER_LANE: number;
  BOARD_SKELETON_CARD_HEIGHT: number;
};

declare global {
  interface Window {
    __ENV__?: Partial<RuntimeEnv>;
  }
}

export const env: RuntimeEnv = {
  API_BASE_URL: window.__ENV__?.API_BASE_URL ?? "http://localhost:8080",
  API_HEADER_NAME: window.__ENV__?.API_HEADER_NAME ?? null,
  API_KEY: window.__ENV__?.API_KEY ?? null,

  BOARD_SKELETON_LANES: Number(window.__ENV__?.BOARD_SKELETON_LANES) || 5,

  BOARD_SKELETON_CARDS_PER_LANE:
    Number(window.__ENV__?.BOARD_SKELETON_CARDS_PER_LANE) || 1,

  BOARD_SKELETON_CARD_HEIGHT:
    Number(window.__ENV__?.BOARD_SKELETON_CARD_HEIGHT) || 80,
};
