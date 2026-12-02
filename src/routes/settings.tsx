import { createFileRoute } from "@tanstack/react-router";
import { SettingsScreen } from "@/components/settings-screen";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · CreatorVerse NG" }] }),
  component: SettingsScreen,
});
