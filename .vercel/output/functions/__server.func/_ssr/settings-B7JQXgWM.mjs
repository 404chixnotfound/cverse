import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { b as useSessionPerson, l as TextArea, o as Button, s as Field, u as TextInput, x as useStudio } from "./router-BevAYSwp.mjs";
import { t as SignInGate } from "./sign-in-gate-G0-1WB9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-B7JQXgWM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SettingsScreen() {
	const ready = useStudio((state) => state.ready);
	const person = useSessionPerson();
	const updateProfile = useStudio((state) => state.updateProfile);
	const signOut = useStudio((state) => state.signOut);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "px-5 py-16 text-sm text-muted",
		children: "Loading studio…"
	});
	if (!person) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignInGate, {
		title: "Settings belong to a studio.",
		body: "Sign in to edit your profile."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsForm, {
		name: person.name,
		title: person.title,
		city: person.city,
		bio: person.bio,
		skills: person.skills.join(", "),
		available: person.available,
		plan: person.plan,
		onSave: (input) => {
			updateProfile(input);
			toast("Profile saved");
		},
		onSignOut: signOut
	}, person.id);
}
function SettingsForm({ name, title, city, bio, skills, available, plan, onSave, onSignOut }) {
	const [draft, setDraft] = (0, import_react.useState)({
		name,
		title,
		city,
		bio,
		skills,
		available
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-5 py-8 md:px-10 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Settings"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-serif text-4xl tracking-tight text-fg",
				children: "Profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-8 space-y-5",
				onSubmit: (event) => {
					event.preventDefault();
					onSave({
						...draft,
						skills: draft.skills.split(",").map((item) => item.trim()).filter(Boolean)
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: draft.name,
							onChange: (event) => setDraft({
								...draft,
								name: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: draft.title,
							onChange: (event) => setDraft({
								...draft,
								title: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "City",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: draft.city,
							onChange: (event) => setDraft({
								...draft,
								city: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Bio",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
							value: draft.bio,
							onChange: (event) => setDraft({
								...draft,
								bio: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Skills",
						hint: "Separate with commas.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: draft.skills,
							onChange: (event) => setDraft({
								...draft,
								skills: event.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center justify-between gap-4 rounded-3xl border border-border px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium text-fg",
							children: "Open to collaborate"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-muted",
							children: "Shows on your profile and in Discover."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: draft.available,
							onChange: (event) => setDraft({
								...draft,
								available: event.target.checked
							}),
							className: "h-5 w-5"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Save profile"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl text-fg",
						children: "Plan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: [
							"You are on the ",
							plan === "creator" ? "Creator" : "Starter",
							" plan.",
							plan === "creator" ? " Briefs can be featured, and requests are unlimited." : " Three published briefs and three requests."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-border p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-fg",
								children: "Starter · ₦0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: "A public profile and a small board."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-border p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-fg",
								children: "Creator · ₦1,500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: "Unlimited briefs, featured placement, priority search."
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 text-sm text-muted underline-offset-4 hover:text-fg hover:underline",
						onClick: () => toast("Billing is not connected in this preview."),
						children: "Manage plan"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-14 border-t border-border pt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onSignOut,
					className: "text-sm text-danger",
					children: "Sign out"
				})
			})
		]
	});
}
var SplitComponent = SettingsScreen;
//#endregion
export { SplitComponent as component };
