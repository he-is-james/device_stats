import { type RouteConfig, index } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  { path: "api/stats", file: "routes/api.stats.tsx" }
] satisfies RouteConfig;
