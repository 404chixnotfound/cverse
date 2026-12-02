import { createFileRoute } from "@tanstack/react-router";
import { NotificationsScreen } from "@/components/notifications-screen";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Alerts · CreatorVerse NG" }] }),
  component: NotificationsScreen,
});
