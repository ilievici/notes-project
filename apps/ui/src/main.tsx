import ReactDOM from "react-dom/client";
import { AppRoot } from "@/app/AppRoot";
import BoardPage from "@/pages/BoardPage";
import "@/index.css";

import { OpenAPI } from "@/api/generated/core/OpenAPI";
import { env } from "./config/env";

OpenAPI.BASE = env.API_BASE_URL;

if (env.API_HEADER_NAME && env.API_KEY) {
  OpenAPI.HEADERS = {
    [env.API_HEADER_NAME]: env.API_KEY,
  };
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <AppRoot>
    <BoardPage />
  </AppRoot>,
);
