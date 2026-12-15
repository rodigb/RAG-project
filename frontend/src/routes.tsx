import type { RouteObject } from "react-router";

import App from "@/App";
import ChatPage from "@/pages/ChatPage";
import KnowledgeBasePage from "@/pages/KnowledgeBasePage";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <ChatPage /> },
      { path: "knowledge-base", element: <KnowledgeBasePage /> },
    ],
  },
];
