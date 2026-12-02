import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Avatar } from "@/components/avatar";
import { SignInGate } from "@/components/sign-in-gate";
import { personById, type CollabStatus } from "@/lib/studio-data";
import { useSessionPerson, useStudio } from "@/lib/studio-store";
import { cn } from "@/lib/cn";

const LABEL: Record<CollabStatus, string> = {
  pending: "Pending",
  accepted: "Accepted",
  declined: "Declined",
  withdrawn: "Withdrawn",
};

export function CollaborateScreen() {
  const ready = useStudio((state) => state.ready);
  const person = useSessionPerson();
  const people = useStudio((state) => state.people);
  const projects = useStudio((state) => state.projects);
  const requests = useStudio((state) => state.requests);
  const [box, setBox] = useState<"received" | "sent">("received");

  if (!ready) return <div className="px-5 py-16 text-sm text-muted">Loading studio…</div>;
  if (!person) return <SignInGate title="Your inbox is inside the studio." body="Sign in to read requests and reply." />;

  const received = requests.filter((request) =>
    projects.some((project) => project.id === request.projectId && project.ownerId === person.id),
  );
  const sent = requests.filter((request) => request.fromId === person.id);
  const rows = box === "received" ? received : sent;

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-10">
      <p className="text-sm text-muted">Collaborate</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl">Requests</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">One thread per seat. No separate messages.</p>

      <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-border p-1 sm:max-w-sm">
        {(
          [
            ["received", `Received ${received.length}`],
            ["sent", `Sent ${sent.length}`],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={box === value}
            onClick={() => setBox(value)}
            className={cn(
              "h-11 rounded-lg px-3 text-sm transition-colors duration-150 ease-out",
              box === value ? "bg-primary text-primary-fg" : "text-muted hover:text-fg",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="mt-10 text-sm text-muted">
          {box === "received" ? "No one has written to your briefs yet." : "You have not sent a request."}
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {rows.map((request) => {
            const project = projects.find((item) => item.id === request.projectId);
            const role = project?.roles.find((item) => item.id === request.roleId);
            const otherId = box === "received" ? request.fromId : project?.ownerId;
            const other = personById(people, otherId);
            return (
              <li key={request.id}>
                <Link to="/collaborate/$id" params={{ id: request.id }} className="flex items-start gap-3 py-4">
                  <Avatar name={other?.name ?? "Creator"} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium text-fg">{other?.name ?? "Creator"}</span>
                      <span className="shrink-0 text-sm text-muted">{LABEL[request.status]}</span>
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      {role?.title ?? "Role"} · {project?.name} · {request.at}
                    </span>
                    <span className="mt-2 block line-clamp-2 text-sm leading-relaxed text-muted">{request.note}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
