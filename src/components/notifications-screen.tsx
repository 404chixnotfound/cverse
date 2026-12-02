import { NoteAnchor } from "@/components/note-link";
import { SignInGate } from "@/components/sign-in-gate";
import { useSessionPerson, useStudio } from "@/lib/studio-store";
import { cn } from "@/lib/cn";

export function NotificationsScreen() {
  const ready = useStudio((state) => state.ready);
  const person = useSessionPerson();
  const notifications = useStudio((state) => state.notifications);
  const markRead = useStudio((state) => state.markRead);
  const markAllRead = useStudio((state) => state.markAllRead);

  if (!ready) return <div className="px-5 py-16 text-sm text-muted">Loading studio…</div>;
  if (!person) return <SignInGate title="Alerts stay with your studio." body="Sign in to see requests and replies." />;

  const mine = notifications.filter((note) => note.userId === person.id);
  const unread = mine.some((note) => !note.read);

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Alerts</p>
          <h1 className="mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl">Notifications</h1>
        </div>
        {unread ? (
          <button type="button" onClick={() => markAllRead()} className="text-sm text-muted hover:text-fg">
            Mark all read
          </button>
        ) : null}
      </div>
      {mine.length === 0 ? (
        <p className="mt-10 text-sm text-muted">Nothing yet.</p>
      ) : (
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {mine.map((note) => (
            <li key={note.id}>
              <NoteAnchor
                link={note.link}
                onClick={() => markRead(note.id)}
                className="block py-4"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className={cn("text-sm font-medium", note.read ? "text-muted" : "text-fg")}>{note.title}</span>
                  <span className="shrink-0 text-xs text-faint">{note.at}</span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{note.body}</span>
              </NoteAnchor>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
