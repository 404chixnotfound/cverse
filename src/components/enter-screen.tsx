import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Avatar } from "@/components/avatar";
import { PERSONAS, personById } from "@/lib/studio-data";
import { useStudio } from "@/lib/studio-store";

export function EnterScreen() {
  const ready = useStudio((state) => state.ready);
  const sessionId = useStudio((state) => state.sessionId);
  const people = useStudio((state) => state.people);
  const signIn = useStudio((state) => state.signIn);
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && sessionId) void navigate({ to: "/" });
  }, [ready, sessionId, navigate]);

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <p className="text-sm text-muted">Studio door</p>
      <h1 className="mt-3 max-w-xl font-serif text-4xl tracking-tight text-fg md:text-5xl">
        Step in as someone who already has work on the board.
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
        This preview keeps the studio in your browser. No account is created, and nothing is billed. Pick a seat to review requests, post a brief, or write to an open role.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {PERSONAS.map((id) => {
          const person = personById(people, id);
          if (!person) return null;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                signIn(id);
                void navigate({ to: "/" });
              }}
              className="rounded-3xl border border-border p-5 text-left transition-colors duration-150 ease-out hover:border-fg/30"
            >
              <Avatar name={person.name} />
              <span className="mt-4 block text-lg font-medium text-fg">{person.name}</span>
              <span className="mt-1 block text-sm text-muted">
                {person.title} · {person.city}
              </span>
              <span className="mt-4 block text-sm leading-relaxed text-muted">{person.bio}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
