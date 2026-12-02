import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { b as useSessionPerson, f as Avatar, i as Route$3, l as TextArea, o as Button, v as personById, x as useStudio } from "./router-BevAYSwp.mjs";
import { t as SignInGate } from "./sign-in-gate-G0-1WB9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/collaborate._id-CU5FrzNY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LABEL = {
	pending: "Pending",
	accepted: "Accepted",
	declined: "Declined",
	withdrawn: "Withdrawn"
};
function ThreadScreen({ id }) {
	const ready = useStudio((state) => state.ready);
	const person = useSessionPerson();
	const people = useStudio((state) => state.people);
	const request = useStudio((state) => state.requests.find((item) => item.id === id) ?? null);
	const project = useStudio((state) => request ? state.projects.find((item) => item.id === request.projectId) ?? null : null);
	const decide = useStudio((state) => state.decide);
	const withdraw = useStudio((state) => state.withdraw);
	const reply = useStudio((state) => state.reply);
	const [body, setBody] = (0, import_react.useState)("");
	const [agreed, setAgreed] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-5 py-16 text-sm text-muted",
		children: "Loading studio…"
	});
	if (!person) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInGate, {
		title: "Threads live in the studio.",
		body: "Sign in to read this request."
	});
	if (!request || !project) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg px-5 py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-4xl text-fg",
			children: "This thread is gone."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/collaborate",
			className: "mt-4 inline-block text-sm text-fg underline",
			children: "Back to requests"
		})]
	});
	const isOwner = project.ownerId === person.id;
	const isRequester = request.fromId === person.id;
	if (!isOwner && !isRequester) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-lg px-5 py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-4xl text-fg",
			children: "This thread is private."
		})
	});
	const role = project.roles.find((item) => item.id === request.roleId);
	const other = personById(people, isOwner ? request.fromId : project.ownerId);
	const closed = request.status === "declined" || request.status === "withdrawn";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-5 py-8 md:px-10 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/collaborate",
				className: "text-sm text-muted hover:text-fg",
				children: "Requests"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				children: LABEL[request.status]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-serif text-4xl tracking-tight text-fg",
				children: project.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-muted",
				children: [
					role?.title ?? "Role",
					" · with ",
					other?.name
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/projects/$id",
				params: { id: project.id },
				className: "mt-3 inline-block text-sm text-fg underline-offset-4 hover:underline",
				children: "Open brief"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 space-y-6",
				children: request.messages.map((message) => {
					const author = personById(people, message.authorId);
					const mine = message.authorId === person.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: mine ? "pl-8" : "pr-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									name: author?.name ?? "Creator",
									size: "sm"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium text-fg",
									children: author?.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-faint",
									children: message.at
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-fg",
							children: message.body
						})]
					}, message.id);
				})
			}),
			isOwner && request.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 rounded-3xl border border-border p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-medium text-fg",
						children: "Decide"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: [
							"Accepting adds ",
							other?.name.split(" ")[0],
							" to the team as ",
							role?.title,
							". You still agree credit and pay between you. The studio does not."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 flex items-start gap-3 text-sm leading-relaxed text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: agreed,
							onChange: (event) => setAgreed(event.target.checked),
							className: "mt-1 h-4 w-4"
						}), "I understand the studio only records the team."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: () => {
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
							},
							children: "Accept"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							onClick: () => {
								const result = decide(request.id, "declined");
								if (!result.ok) setError(result.error);
								else {
									setError("");
									toast("Declined");
								}
							},
							children: "Decline"
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-danger",
						children: error
					}) : null
				]
			}) : null,
			isRequester && request.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "danger",
				className: "mt-8",
				onClick: () => {
					const result = withdraw(request.id);
					if (!result.ok) toast(result.error);
					else toast("Request withdrawn");
				},
				children: "Withdraw request"
			}) : null,
			closed ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-10",
				onSubmit: (event) => {
					event.preventDefault();
					const result = reply(request.id, body);
					if (!result.ok) {
						setError(result.error);
						return;
					}
					setBody("");
					setError("");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-medium text-fg",
						children: ["Reply", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
							className: "mt-2",
							value: body,
							onChange: (event) => setBody(event.target.value)
						})]
					}),
					error && !(isOwner && request.status === "pending") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-danger",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						className: "mt-3",
						children: "Send reply"
					})
				]
			})
		]
	});
}
var SplitComponent = function ThreadRoute() {
	const { id } = Route$3.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreadScreen, { id });
};
//#endregion
export { SplitComponent as component };
