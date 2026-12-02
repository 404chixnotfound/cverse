import { Link } from "@tanstack/react-router";
import { buttonStyles } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

export function SignInGate({ title, body }: { title: string; body: string }) {
  return (
    <div className="mx-auto max-w-lg px-5 py-20">
      <h1 className="font-serif text-4xl tracking-tight text-fg">{title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
      <Link to="/enter" className={cn(buttonStyles(), "mt-6")}>
        Enter the studio
      </Link>
    </div>
  );
}