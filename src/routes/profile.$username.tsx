import { createFileRoute } from "@tanstack/react-router";
import { ProfileScreen } from "@/components/profile-screen";

export const Route = createFileRoute("/profile/$username")({
  head: () => ({ meta: [{ title: "Profile · CreatorVerse NG" }] }),
  component: function ProfileRoute() {
    const { username } = Route.useParams();
    return <ProfileScreen username={username} />;
  },
});
