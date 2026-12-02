import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { h as STAGES, l as TextArea, o as Button, p as CATEGORIES, s as Field, u as TextInput, x as useStudio } from "./router-BevAYSwp.mjs";
import { t as SignInGate } from "./sign-in-gate-G0-1WB9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects.new-C0gB5NCH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function NewBriefScreen() {
	const ready = useStudio((state) => state.ready);
	const sessionId = useStudio((state) => state.sessionId);
	const createProject = useStudio((state) => state.createProject);
	const navigate = useNavigate();
	const [name, setName] = (0, import_react.useState)("");
	const [tagline, setTagline] = (0, import_react.useState)("");
	const [summary, setSummary] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("Tools");
	const [stage, setStage] = (0, import_react.useState)("idea");
	const [city, setCity] = (0, import_react.useState)("Lagos");
	const [tech, setTech] = (0, import_react.useState)("");
	const [roleTitle, setRoleTitle] = (0, import_react.useState)("");
	const [roleDetail, setRoleDetail] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-5 py-16 text-sm text-muted",
		children: "Loading studio…"
	});
	if (!sessionId) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInGate, {
		title: "Post from inside the studio.",
		body: "Sign in, then write the brief."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-5 py-8 md:px-10 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "New brief"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-serif text-4xl tracking-tight text-fg",
				children: "What are you building?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-muted",
				children: "A stranger should understand the work and the seat in one sitting."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-8 space-y-5",
				onSubmit: (event) => {
					event.preventDefault();
					const result = createProject({
						name,
						tagline,
						summary,
						category,
						stage,
						city,
						tech: tech.split(",").map((item) => item.trim()).filter(Boolean),
						roles: [{
							title: roleTitle,
							detail: roleDetail
						}]
					});
					if (!result.ok) {
						setError(result.error);
						return;
					}
					toast("Brief published");
					navigate({
						to: "/projects/$id",
						params: { id: result.id }
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: name,
							onChange: (event) => setName(event.target.value),
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "One line",
						hint: "What it is, not a slogan.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: tagline,
							onChange: (event) => setTagline(event.target.value),
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "The brief",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
							value: summary,
							onChange: (event) => setSummary(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Category",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: category,
								onChange: (event) => setCategory(event.target.value),
								className: "h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-fg",
								children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Stage",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: stage,
								onChange: (event) => setStage(event.target.value),
								className: "h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-fg",
								children: STAGES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: item.id,
									children: item.label
								}, item.id))
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "City",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: city,
							onChange: (event) => setCity(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Tools",
						hint: "Optional. Comma separated.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: tech,
							onChange: (event) => setTech(event.target.value),
							placeholder: "React, Postgres"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "First open role",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: roleTitle,
							onChange: (event) => setRoleTitle(event.target.value),
							placeholder: "Backend engineer"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "What that person does",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
							value: roleDetail,
							onChange: (event) => setRoleDetail(event.target.value)
						})
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-danger",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Publish brief"
					})
				]
			})
		]
	});
}
var SplitComponent = NewBriefScreen;
//#endregion
export { SplitComponent as component };
