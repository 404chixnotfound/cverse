import { createFileRoute } from "@tanstack/react-router";
import { ProjectScreen } from "@/components/project-screen";

export const Route = createFileRoute("/projects/$id")({
  head: () => ({ meta: [{ title: "Brief · CreatorVerse NG" }] }),
  component: function ProjectRoute() {
    const { id } = Route.useParams();
    return <ProjectScreen id={id} />;
  },
});
