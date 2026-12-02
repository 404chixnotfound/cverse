import { Link } from "@tanstack/react-router";
import { Avatar } from "@/components/avatar";
import { Cover } from "@/components/cover";
import { openRoles, personById, stageLabel, type Person, type Project } from "@/lib/studio-data";

export function ProjectCard({ project, people }: { project: Project; people: Person[] }) {
  const owner = personById(people, project.ownerId);
  const openings = openRoles(project).length;

  return (
    <Link
      to="/projects/$id"
      params={{ id: project.id }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-colors duration-150 ease-out hover:border-fg/30"
    >
      <Cover
        variant={project.cover}
        label={project.name}
        kicker={project.category}
        meta={`${stageLabel(project.stage)} · ${project.city}`}
      />
      <div className="flex flex-1 flex-col p-4">
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 text-sm text-fg">
            <Avatar name={owner?.name ?? "Studio"} size="sm" />
            <span className="truncate">{owner?.name ?? "Studio"}</span>
          </span>
          <span className="shrink-0 text-sm tabular-nums text-muted">
            {openings > 0 ? `${openings} open` : "Filled"}
          </span>
        </div>
      </div>
    </Link>
  );
}
