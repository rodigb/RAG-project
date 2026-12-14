import type { RouteObject } from "react-router";

import App from "@/App";
import LandingPage from "@/pages/LandingPage";
import NotFoundPage from "@/pages/NotFoundPage";

export const routes: RouteObject[] = [
  {
    element: <App />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
