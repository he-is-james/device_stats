import type { Route } from "./+types/home";
import { Stats } from "../stats/stats";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Raspberry Pi Stats" },
    { name: "description", content: "View Raspberry Pi Usage Stats" },
  ];
}

export default function Home() {
  return <Stats />;
}
