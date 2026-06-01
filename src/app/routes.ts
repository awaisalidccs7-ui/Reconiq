import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { Features } from "./pages/Features";
import { Architecture } from "./pages/Architecture";
import { Benchmarks } from "./pages/Benchmarks";
import { Pricing } from "./pages/Pricing";
import { FAQ } from "./pages/FAQ";
import { Privacy } from "./pages/Privacy";
import { Demo } from "./pages/Demo";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "features", Component: Features },
      { path: "architecture", Component: Architecture },
      { path: "benchmarks", Component: Benchmarks },
      { path: "pricing", Component: Pricing },
      { path: "faq", Component: FAQ },
      { path: "privacy", Component: Privacy },
      { path: "demo", Component: Demo },
      { path: "*", Component: NotFound },
    ],
  },
]);
