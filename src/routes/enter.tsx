import { createFileRoute } from "@tanstack/react-router";
import { EnterScreen } from "@/components/enter-screen";

export const Route = createFileRoute("/enter")({
  head: () => ({ meta: [{ title: "Enter the studio · CreatorVerse NG" }] }),
  component: EnterScreen,
});
