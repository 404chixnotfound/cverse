//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-DZD5qfVf.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/workspace/src/routes/__root.tsx",
		children: [
			"/",
			"/collaborate",
			"/discover",
			"/enter",
			"/notifications",
			"/settings",
			"/profile/$username",
			"/projects/$id",
			"/projects/new"
		],
		preloads: [
			"/assets/index-qqmL0XmH.js",
			"/assets/studio-store-DuE_Q_DQ.js",
			"/assets/preload-helper-B7-BNDBi.js",
			"/assets/primitives-4VXfTho8.js"
		],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-qqmL0XmH.js"
		} }]
	},
	"/": {
		filePath: "/workspace/src/routes/index.tsx",
		children: void 0,
		preloads: ["/assets/routes-nUi0aIxF.js", "/assets/project-card-B6A4HTA7.js"]
	},
	"/collaborate": {
		filePath: "/workspace/src/routes/collaborate.tsx",
		children: ["/collaborate/$id"],
		preloads: ["/assets/collaborate-Cgb_YoFo.js", "/assets/sign-in-gate-BKj_lhSo.js"]
	},
	"/discover": {
		filePath: "/workspace/src/routes/discover.tsx",
		children: void 0,
		preloads: ["/assets/discover-Bm7BE3BN.js", "/assets/project-card-B6A4HTA7.js"]
	},
	"/enter": {
		filePath: "/workspace/src/routes/enter.tsx",
		children: void 0,
		preloads: ["/assets/enter-DhZBYCog.js", "/assets/useNavigate-DHNBGtyx.js"]
	},
	"/notifications": {
		filePath: "/workspace/src/routes/notifications.tsx",
		children: void 0,
		preloads: ["/assets/notifications-CSDq3A5F.js", "/assets/sign-in-gate-BKj_lhSo.js"]
	},
	"/settings": {
		filePath: "/workspace/src/routes/settings.tsx",
		children: void 0,
		preloads: ["/assets/settings-BtyzgHAV.js", "/assets/sign-in-gate-BKj_lhSo.js"]
	},
	"/collaborate/$id": {
		filePath: "/workspace/src/routes/collaborate.$id.tsx",
		children: void 0,
		preloads: ["/assets/collaborate._id-ilDKLXuE.js"]
	},
	"/profile/$username": {
		filePath: "/workspace/src/routes/profile.$username.tsx",
		children: void 0,
		preloads: ["/assets/profile._username-CdoLk0d2.js", "/assets/project-card-B6A4HTA7.js"]
	},
	"/projects/$id": {
		filePath: "/workspace/src/routes/projects.$id.tsx",
		children: void 0,
		preloads: [
			"/assets/projects._id-DRxpiJBU.js",
			"/assets/useNavigate-DHNBGtyx.js",
			"/assets/cover-DTJcq8vS.js"
		]
	},
	"/projects/new": {
		filePath: "/workspace/src/routes/projects.new.tsx",
		children: void 0,
		preloads: [
			"/assets/projects.new-BolInFxA.js",
			"/assets/useNavigate-DHNBGtyx.js",
			"/assets/sign-in-gate-BKj_lhSo.js"
		]
	}
} });
//#endregion
export { tsrStartManifest };
