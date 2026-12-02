import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as openRoles, c as StatusText, f as Avatar, l as TextArea, n as Route$1, o as Button, s as Field, v as personById, x as useStudio, y as stageLabel } from "./router-BevAYSwp.mjs";
import { t as Cover } from "./cover-DY5p_JDK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects._id-CWTT0fWL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProjectScreen({ id }) {
	const navigate = useNavigate();
	const project = useStudio((state) => state.projects.find((item) => item.id === id) ?? null);
	const people = useStudio((state) => state.people);
	const requests = useStudio((state) => state.requests);
	const sessionId = useStudio((state) => state.sessionId);
	const toggleSave = useStudio((state) => state.toggleSave);
	const publish = useStudio((state) => state.publish);
	const toggleMilestone = useStudio((state) => state.toggleMilestone);
	const sendRequest = useStudio((state) => state.sendRequest);
	const [tab, setTab] = (0, import_react.useState)("brief");
	const [roleId, setRoleId] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [agreed, setAgreed] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [reported, setReported] = (0, import_react.useState)(false);
	if (!project) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg px-5 py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-4xl text-fg",
			children: "This brief is not on the board."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/discover",
			search: { open: false },
			className: "mt-6 inline-block text-sm text-fg underline",
			children: "Back to discover"
		})]
	});
	const isOwner = sessionId === project.ownerId;
	if (project.draft && !isOwner) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg px-5 py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-4xl text-fg",
			children: "This brief is still a draft."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Only the owner can see it until it is published."
		})]
	});
	const owner = personById(people, project.ownerId);
	const openings = openRoles(project);
	const saved = !!sessionId && project.savedBy.includes(sessionId);
	const mine = requests.find((request) => request.projectId === project.id && request.fromId === sessionId && request.status === "pending");
	const selectedRole = roleId || openings[0]?.id || "";
	function onRequest() {
		if (!agreed) {
			setError("Confirm that ownership stays between you and the team.");
			return;
		}
		const result = sendRequest({
			projectId: project.id,
			roleId: selectedRole,
			note
		});
		if (!result.ok) {
			setError(result.error);
			return;
		}
		setError("");
		setNote("");
		toast("Request sent");
		navigate({
			to: "/collaborate/$id",
			params: { id: result.id }
		});
	}
	async function copyLink() {
		try {
			await navigator.clipboard.writeText(window.location.href);
			toast("Link copied");
		} catch {
			toast("Could not copy the link");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-5xl px-5 py-8 md:px-10 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cover, {
				variant: project.cover,
				label: project.name,
				kicker: project.draft ? "Draft" : project.category,
				meta: `${stageLabel(project.stage)} · ${project.city}`,
				heading: true,
				className: "min-h-56 rounded-3xl border border-border p-6 md:min-h-64 md:p-8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl text-base leading-relaxed text-muted",
					children: project.tagline
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						onClick: () => void copyLink(),
						children: "Copy link"
					}), sessionId && !isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						onClick: () => toggleSave(project.id),
						children: saved ? "Saved" : "Save"
					}) : null]
				})]
			}),
			owner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/profile/$username",
				params: { username: owner.username },
				className: "mt-6 inline-flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
					name: owner.name,
					size: "sm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm font-medium text-fg",
					children: owner.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block text-sm text-muted",
					children: [
						owner.title,
						" · ",
						owner.city
					]
				})] })]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-1 overflow-x-auto border-b border-border",
						children: [
							["brief", "Brief"],
							["roles", "Roles"],
							["milestones", "Milestones"],
							["team", "Team"]
						].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": tab === value,
							onClick: () => setTab(value),
							className: tab === value ? "h-11 shrink-0 border-b border-fg px-3 text-sm text-fg" : "h-11 shrink-0 px-3 text-sm text-muted hover:text-fg",
							children: label
						}, value))
					}),
					tab === "brief" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base leading-relaxed text-fg",
								children: project.summary
							}),
							project.tech.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-sm text-muted",
								children: project.tech.join(" · ")
							}) : null,
							project.references.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-medium text-fg",
									children: "References"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-1 text-sm text-muted",
									children: project.references.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
								})]
							}) : null
						]
					}),
					tab === "roles" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 divide-y divide-border",
						children: project.roles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-medium text-fg",
									children: role.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusText, {
									tone: role.filled ? "neutral" : "success",
									children: role.filled ? "Filled" : "Open"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted",
								children: role.detail
							})]
						}, role.id))
					}),
					tab === "milestones" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4",
						children: project.milestones.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-muted",
							children: "No milestones yet."
						}) : project.milestones.map((milestone) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "border-b border-border",
							children: isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => toggleMilestone(project.id, milestone.id),
								className: "flex w-full items-center justify-between gap-3 py-4 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: milestone.done ? "text-sm text-muted line-through" : "text-sm text-fg",
									children: milestone.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted",
									children: milestone.done ? "Done" : "Mark done"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: milestone.done ? "text-sm text-muted line-through" : "text-sm text-fg",
									children: milestone.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted",
									children: milestone.done ? "Done" : "Open"
								})]
							})
						}, milestone.id))
					}),
					tab === "team" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 divide-y divide-border",
						children: project.team.map((member) => {
							const person = personById(people, member.personId);
							if (!person) return null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/profile/$username",
								params: { username: person.username },
								className: "flex items-center gap-3 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									name: person.name,
									size: "sm"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium text-fg",
									children: person.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm text-muted",
									children: member.role
								})] })]
							}) }, member.personId);
						})
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "h-fit rounded-3xl border border-border p-4 lg:sticky lg:top-8",
					children: project.draft && isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium text-fg",
							children: "Still a draft"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: "Publish it when the brief is something you would send to a stranger."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							className: "mt-4 w-full",
							onClick: () => publish(project.id),
							children: "Publish brief"
						})
					] }) : isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium text-fg",
							children: "You own this brief"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: openings.length === 0 ? "Every listed role is filled." : `${openings.length} role${openings.length === 1 ? "" : "s"} still open. Requests arrive in Collaborate.`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/collaborate",
							className: "mt-4 inline-block text-sm font-medium text-fg underline-offset-4 hover:underline",
							children: "Open inbox"
						})
					] }) : !sessionId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium text-fg",
							children: "Request a seat"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: "Sign in to write to the owner. The note is the whole application."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/enter",
							className: "mt-4 inline-flex h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-fg",
							children: "Enter the studio"
						})
					] }) : mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium text-fg",
							children: "Request pending"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: "The owner has your note. You can add to the thread or withdraw."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/collaborate/$id",
							params: { id: mine.id },
							className: "mt-4 inline-block text-sm font-medium text-fg underline-offset-4 hover:underline",
							children: "Open thread"
						})
					] }) : openings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-medium text-fg",
						children: "No open roles"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: "This brief is not taking requests right now."
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (event) => {
							event.preventDefault();
							onRequest();
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-medium text-fg",
								children: "Request a seat"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Role",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: selectedRole,
										onChange: (event) => setRoleId(event.target.value),
										className: "h-11 w-full rounded-lg border border-border bg-bg px-3 text-sm text-fg",
										children: openings.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: role.id,
											children: role.title
										}, role.id))
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Note",
									hint: "Say what you have shipped that is close to this, and how you would start.",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
										value: note,
										onChange: (event) => setNote(event.target.value),
										maxLength: 600
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-4 flex items-start gap-3 text-sm leading-relaxed text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: agreed,
									onChange: (event) => setAgreed(event.target.checked),
									className: "mt-1 h-4 w-4 accent-white"
								}), "Credit and ownership stay between us. The studio only records the team."]
							}),
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-danger",
								children: error
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								className: "mt-4 w-full",
								children: "Send request"
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "mt-12 max-w-xl border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "text-sm text-muted",
					children: "Report this brief"
				}), reported ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "Report noted in this preview. A moderator would see it on the live studio."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-3",
					onSubmit: (event) => {
						event.preventDefault();
						setReported(true);
						toast("Report noted");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm text-muted",
						children: ["Reason", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "mt-2 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-fg",
							defaultValue: "Misleading",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Spam" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Harassment" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Misleading" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Something else" })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "secondary",
						className: "mt-3",
						children: "File report"
					})]
				})]
			})
		]
	});
}
var SplitComponent = function ProjectRoute() {
	const { id } = Route$1.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectScreen, { id });
};
//#endregion
export { SplitComponent as component };
