import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { b as useSessionPerson, g as cn, x as useStudio } from "./router-BevAYSwp.mjs";
import { t as SignInGate } from "./sign-in-gate-G0-1WB9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications-D5EgPy6V.js
var import_jsx_runtime = require_jsx_runtime();
function NoteAnchor({ link, className, children, onClick }) {
	if (link.kind === "request") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/collaborate/$id",
		params: { id: link.id },
		className,
		onClick,
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/projects/$id",
		params: { id: link.id },
		className,
		onClick,
		children
	});
}
function NotificationsScreen() {
	const ready = useStudio((state) => state.ready);
	const person = useSessionPerson();
	const notifications = useStudio((state) => state.notifications);
	const markRead = useStudio((state) => state.markRead);
	const markAllRead = useStudio((state) => state.markAllRead);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-5 py-16 text-sm text-muted",
		children: "Loading studio…"
	});
	if (!person) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInGate, {
		title: "Alerts stay with your studio.",
		body: "Sign in to see requests and replies."
	});
	const mine = notifications.filter((note) => note.userId === person.id);
	const unread = mine.some((note) => !note.read);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Alerts"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl",
				children: "Notifications"
			})] }), unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => markAllRead(),
				className: "text-sm text-muted hover:text-fg",
				children: "Mark all read"
			}) : null]
		}), mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-10 text-sm text-muted",
			children: "Nothing yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-8 divide-y divide-border border-y border-border",
			children: mine.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NoteAnchor, {
				link: note.link,
				onClick: () => markRead(note.id),
				className: "block py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("text-sm font-medium", note.read ? "text-muted" : "text-fg"),
						children: note.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 text-xs text-faint",
						children: note.at
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-sm leading-relaxed text-muted",
					children: note.body
				})]
			}) }, note.id))
		})]
	});
}
var SplitComponent = NotificationsScreen;
//#endregion
export { SplitComponent as component };
