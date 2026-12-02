import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { b as useSessionPerson, f as Avatar, g as cn, v as personById, x as useStudio } from "./router-BevAYSwp.mjs";
import { t as SignInGate } from "./sign-in-gate-G0-1WB9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/collaborate-Cx7eqlYr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LABEL = {
	pending: "Pending",
	accepted: "Accepted",
	declined: "Declined",
	withdrawn: "Withdrawn"
};
function CollaborateScreen() {
	const ready = useStudio((state) => state.ready);
	const person = useSessionPerson();
	const people = useStudio((state) => state.people);
	const projects = useStudio((state) => state.projects);
	const requests = useStudio((state) => state.requests);
	const [box, setBox] = (0, import_react.useState)("received");
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-5 py-16 text-sm text-muted",
		children: "Loading studio…"
	});
	if (!person) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInGate, {
		title: "Your inbox is inside the studio.",
		body: "Sign in to read requests and reply."
	});
	const received = requests.filter((request) => projects.some((project) => project.id === request.projectId && project.ownerId === person.id));
	const sent = requests.filter((request) => request.fromId === person.id);
	const rows = box === "received" ? received : sent;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Collaborate"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-serif text-4xl tracking-tight text-fg md:text-5xl",
				children: "Requests"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: "One thread per seat. No separate messages."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-1 rounded-xl border border-border p-1 sm:max-w-sm",
				children: [["received", `Received ${received.length}`], ["sent", `Sent ${sent.length}`]].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": box === value,
					onClick: () => setBox(value),
					className: cn("h-11 rounded-lg px-3 text-sm transition-colors duration-150 ease-out", box === value ? "bg-primary text-primary-fg" : "text-muted hover:text-fg"),
					children: label
				}, value))
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-10 text-sm text-muted",
				children: box === "received" ? "No one has written to your briefs yet." : "You have not sent a request."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 divide-y divide-border border-y border-border",
				children: rows.map((request) => {
					const project = projects.find((item) => item.id === request.projectId);
					const role = project?.roles.find((item) => item.id === request.roleId);
					const otherId = box === "received" ? request.fromId : project?.ownerId;
					const other = personById(people, otherId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/collaborate/$id",
						params: { id: request.id },
						className: "flex items-start gap-3 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: other?.name ?? "Creator",
							size: "sm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-baseline justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium text-fg",
										children: other?.name ?? "Creator"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 text-sm text-muted",
										children: LABEL[request.status]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-1 block text-sm text-muted",
									children: [
										role?.title ?? "Role",
										" · ",
										project?.name,
										" · ",
										request.at
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 block line-clamp-2 text-sm leading-relaxed text-muted",
									children: request.note
								})
							]
						})]
					}) }, request.id);
				})
			})
		]
	});
}
var SplitComponent = CollaborateScreen;
//#endregion
export { SplitComponent as component };
