import { createFileRoute } from "@tanstack/react-router";
import { NewBriefScreen } from "@/components/new-brief-screen";

export const Route = createFileRoute("/projects/new")({
  head: () => ({ meta: [{ title: "New brief · CreatorVerse NG" }] }),
  component: NewBriefScreen,
});
