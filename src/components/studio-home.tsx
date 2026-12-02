import { Link } from "@tanstack/react-router";
import { Avatar } from "@/components/avatar";
import { ProjectCard } from "@/components/project-card";
import { buttonStyles } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { openRoles, personById, stageLabel } from "@/lib/studio-data";
import { useSessionPerson, useStudio } from "@/lib/studio-store";

export function StudioHome() {
  const person = useSessionPerson();
  const people = useStudio((state) => state.people);
  const projects = useStudio((state) => state.projects);
  const requests = useStudio((state) => state.requests);
  const publish = useStudio((state) => state.publish);
  const sessionId = person?.id ?? null;

  const mine = projects.filter((project) => project.ownerId === sessionId);
  const drafts = mine.filter((project) => project.draft);
  const published = mine.filter((project) => !project.draft);
  const incoming = requests.filter(
    (request) =>
      request.status === "pending" &&
      projects.some((project) => project.id === request.projectId && project.ownerId === sessionId),
  );
  const saved = projects.filter((project) => sessionId && project.savedBy.includes(sessionId) && !project.draft);
  const suggestions = projects
    .filter((project) => !project.draft && project.ownerId !== sessionId && project.accepting && openRoles(project).length > 0)
    .slice(0, 3);

  const first = person?.name.split(" ")[0] ?? "there";

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 md:px-10 md:py-10">
      <p className="text-sm text-muted">Studio</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl">Welcome back, {first}.</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Requests, drafts, and briefs that still have an open seat.
      </p>

      <dl className="mt-8 grid grid-cols-3 gap-3">
        {[
          { label: "Waiting", value: incoming.length, to: "/collaborate" as const },
          { label: "Your briefs", value: mine.length, to: person ? (`/profile/${person.username}` as const) : null },
          { label: "Saved", value: saved.length, to: null },
        ].map((item) => {
          const body = (
            <>
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="mt-1 font-serif text-3xl tabular-nums text-fg">{item.value}</dd>
            </>
          );
          return item.to === "/collaborate" ? (
            <Link key={item.label} to="/collaborate" className="rounded-3xl border border-border p-4 hover:border-fg/25">
              {body}
            </Link>
          ) : item.to && person ? (
            <Link
              key={item.label}
              to="/profile/$username"
              params={{ username: person.username }}
              className="rounded-3xl border border-border p-4 hover:border-fg/25"
            >
              {body}
            </Link>
          ) : (
            <div key={item.label} className="rounded-3xl border border-border p-4">
              {body}
            </div>
          );
        })}
      </dl>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <section>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-medium text-fg">Requests waiting</h2>
            <Link to="/collaborate" className="text-sm text-muted hover:text-fg">
              Inbox
            </Link>
          </div>
          {incoming.length === 0 ? (
            <p className="mt-4 text-sm leading-relaxed text-muted">Nothing waiting on you. New requests land here.</p>
          ) : (
            <ul className="mt-2 divide-y divide-border border-y border-border">
              {incoming.map((request) => {
                const project = projects.find((item) => item.id === request.projectId);
                const from = personById(people, request.fromId);
                const role = project?.roles.find((item) => item.id === request.roleId);
                return (
                  <li key={request.id}>
                    <Link
                      to="/collaborate/$id"
                      params={{ id: request.id }}
                      className="flex items-start gap-3 py-4"
                    >
                      <Avatar name={from?.name ?? "Creator"} size="sm" />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-fg">{from?.name}</span>
                        <span className="mt-1 block text-sm text-muted">
                          {role?.title ?? "Role"} on {project?.name} · {request.at}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section>
          <h2 className="text-lg font-medium text-fg">Your briefs</h2>
          {mine.length === 0 ? (
            <div className="mt-4">
              <p className="text-sm leading-relaxed text-muted">You have not posted a brief yet.</p>
              <Link to="/projects/new" className={cn(buttonStyles(), "mt-4")}>
                New brief
              </Link>
            </div>
          ) : (
            <ul className="mt-2 divide-y divide-border border-y border-border">
              {published.map((project) => (
                <li key={project.id} className="flex items-center justify-between gap-3 py-4">
                  <div className="min-w-0">
                    <Link to="/projects/$id" params={{ id: project.id }} className="text-sm font-medium text-fg hover:underline">
                      {project.name}
                    </Link>
                    <p className="mt-1 text-sm text-muted">
                      {stageLabel(project.stage)} · {openRoles(project).length} open
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-faint">{project.updatedLabel}</span>
                </li>
              ))}
              {drafts.map((project) => (
                <li key={project.id} className="flex items-center justify-between gap-3 py-4">
                  <div className="min-w-0">
                    <Link to="/projects/$id" params={{ id: project.id }} className="text-sm font-medium text-fg hover:underline">
                      {project.name}
                    </Link>
                    <p className="mt-1 text-sm text-muted">Draft · not on the board</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => publish(project.id)}
                    className="text-sm font-medium text-fg underline-offset-4 hover:underline"
                  >
                    Publish
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl tracking-tight text-fg">Open seats</h2>
          <Link to="/discover" search={{ open: true }} className="text-sm text-muted hover:text-fg">
            Discover
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {suggestions.map((project) => (
            <ProjectCard key={project.id} project={project} people={people} />
          ))}
        </div>
      </section>
    </div>
  );
}
