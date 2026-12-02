import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { NoteLink } from "@/lib/studio-data";

export function NoteAnchor({
  link,
  className,
  children,
  onClick,
}: {
  link: NoteLink;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (link.kind === "request") {
    return (
      <Link to="/collaborate/$id" params={{ id: link.id }} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <Link to="/projects/$id" params={{ id: link.id }} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
