export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["Muhammed-Asim-N-CV.pdf"]),
	mimeTypes: {".pdf":"application/pdf"},
	_: {
		client: {start:"_app/immutable/entry/start.DB7ZBo9D.js",app:"_app/immutable/entry/app.BLnSkItT.js",imports:["_app/immutable/entry/start.DB7ZBo9D.js","_app/immutable/chunks/B16PKjxQ.js","_app/immutable/chunks/Dyjknmly.js","_app/immutable/chunks/DN5SnJMY.js","_app/immutable/entry/app.BLnSkItT.js","_app/immutable/chunks/B16PKjxQ.js","_app/immutable/chunks/Bu_PrDE-.js","_app/immutable/chunks/Weh9fPjj.js","_app/immutable/chunks/DN5SnJMY.js","_app/immutable/chunks/DzwXaeum.js","_app/immutable/chunks/C1v1oN0K.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
