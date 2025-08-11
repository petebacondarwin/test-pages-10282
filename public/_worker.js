export default {
	fetch: (request, env) => {
		return new Response("API Hello, World!", {
			headers: {
				"Content-Type": "text/plain",
			},
		});
	},
};
