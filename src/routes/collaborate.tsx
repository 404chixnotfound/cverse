import { createFileRoute } from "@tanstack/react-router";
import { CollaborateScreen } from "@/components/collaborate-screen";

export const Route = createFileRoute("/collaborate")({
  head: () => ({ meta: [{ title: "Requests · CreatorVerse NG" }] }),
  component: CollaborateScreen,
});
