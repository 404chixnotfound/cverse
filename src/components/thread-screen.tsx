import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Avatar } from "@/components/avatar";
import { Button, TextArea } from "@/components/ui/primitives";
import { personById, type CollabStatus } from "@/lib/studio-data";
import { useSessionPerson, useStudio } from "@/lib/studio-store";
import { SignInGate } from "@/components/sign-in-gate";

const LABEL: Record<CollabStatus, string> = {
  pending: "Pending",
  accepted: "Accepted",
  declined: "Declined",
  withdrawn: "Withdrawn",
};

export function ThreadScreen({ id }: { id: string }) {
  const ready = useStudio((state) => state.ready);
  const person = useSessionPerson();
  const people = useStudio((state) => state.people);
  const request = useStudio((state) => state.requests.find((item) => item.id === id) ?? null);
  const project = useStudio((state) =>
    request ? (state.projects.find((item) => item.id === request.projectId) ?? null) : null,
  );
  const decide = useStudio((state) => state.decide);
  const withdraw = useStudio((state) => state.withdraw);
  const reply = useStudio((state) => state.reply);
  const [body, setBody] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  if (!ready) return <div className="px-5 py-16 text-sm text-muted">Loading studio…</div>;
  if (!person) return <SignInGate title="Threads live in the studio." body="Sign in to read this request." />;
  if (!request || !project) {
    return (
      <div className="mx-auto max-w-lg px-5 py-20">
        <h1 className="font-serif text-4xl text-fg">This thread is gone.</h1>
        <Link to="/collaborate" className="mt-4 inline-block text-sm text-fg underline">
          Back to requests
        </Link>
      </div>
    );
  }

  const isOwner = project.ownerId === person.id;
  const isRequester = request.fromId === person.id;
  if (!isOwner && !isRequester) {
    return (
      <div className="mx-auto max-w-lg px-5 py-20">
        <h1 className="font-serif text-4xl text-fg">This thread is private.</h1>
      </div>
    );
  }

  const role = project.roles.find((item) => item.id === request.roleId);
  const other = personById(people, isOwner ? request.fromId : project.ownerId);
  const closed = request.status === "declined" || request.status === "withdrawn";

  return (
    <div className="mx-auto max-w-2xl px-5 py-8 md:px-10 md:py-10">
      <Link to="/collaborate" className="text-sm text-muted hover:text-fg">
        Requests
      </Link>
      <p className="mt-6 text-sm text-muted">{LABEL[request.status]}</p>
      <h1 className="mt-2 font-serif text-4xl tracking-tight text-fg">{project.name}</h1>
      <p className="mt-2 text-sm text-muted">
        {role?.title ?? "Role"} · with {other?.name}
      </p>
      <Link to="/projects/$id" params={{ id: project.id }} className="mt-3 inline-block text-sm text-fg underline-offset-4 hover:underline">
        Open brief
      </Link>

      <ol className="mt-8 space-y-6">
        {request.messages.map((message) => {
          const author = personById(people, message.authorId);
          const mine = message.authorId === person.id;
          return (
            <li key={message.id} className={mine ? "pl-8" : "pr-8"}>
              <div className="flex items-center gap-2">
                <Avatar name={author?.name ?? "Creator"} size="sm" />
                <span className="text-sm font-medium text-fg">{author?.name}</span>
                <span className="text-xs text-faint">{message.at}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-fg">{message.body}</p>
            </li>
          );
        })}
      </ol>

      {isOwner && request.status === "pending" ? (
        <div className="mt-10 rounded-3xl border border-border p-4">
          <h2 className="text-base font-medium text-fg">Decide</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Accepting adds {other?.name.split(" ")[0]} to the team as {role?.title}. You still agree credit and pay between you. The studio does not.
          </p>
          <label className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-muted">
            <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} className="mt-1 h-4 w-4" />
            I understand the studio only records the team.
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              onClick={() => {
                if (!agreed) {
                  setError("Confirm the ownership note first.");
                  return;
                }
                const result = decide(request.id, "accepted");
                if (!result.ok) setError(result.error);
                else {
                  setError("");
                  toast("Accepted");
                }
              }}
            >
              Accept
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                const result = decide(request.id, "declined");
                if (!result.ok) setError(result.error);
                else {
                  setError("");
                  toast("Declined");
                }
              }}
            >
              Decline
            </Button>
          </div>
          {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
        </div>
      ) : null}

      {isRequester && request.status === "pending" ? (
        <Button
          type="button"
          variant="danger"
          className="mt-8"
          onClick={() => {
            const result = withdraw(request.id);
            if (!result.ok) toast(result.error);
            else toast("Request withdrawn");
          }}
        >
          Withdraw request
        </Button>
      ) : null}

      {closed ? null : (
        <form
          className="mt-10"
          onSubmit={(event) => {
            event.preventDefault();
            const result = reply(request.id, body);
            if (!result.ok) {
              setError(result.error);
              return;
            }
            setBody("");
            setError("");
          }}
        >
          <label className="block text-sm font-medium text-fg">
            Reply
            <TextArea className="mt-2" value={body} onChange={(event) => setBody(event.target.value)} />
          </label>
          {error && !(isOwner && request.status === "pending") ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
          <Button type="submit" className="mt-3">
            Send reply
          </Button>
        </form>
      )}
    </div>
  );
}
