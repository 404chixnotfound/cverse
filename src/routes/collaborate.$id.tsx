import { createFileRoute } from "@tanstack/react-router";
import { ThreadScreen } from "@/components/thread-screen";

export const Route = createFileRoute("/collaborate/$id")({
  head: () => ({ meta: [{ title: "Request · CreatorVerse NG" }] }),
  component: function ThreadRoute() {
    const { id } = Route.useParams();
    return <ThreadScreen id={id} />;
  },
});
