import { FastifyInstance } from "fastify";
import { WikiController } from "../controllers/wiki_controller";

const controller = new WikiController();

export async function WikiRoutes(app: FastifyInstance)
{
	app.get("/wiki/read", async (request) => {
		const query = request.query as {path:string};
		return controller.read(query.path);
	});

	app.get("/wiki/search", async (request) => {
		const query = request.query as {keyword:string};
		return controller.search(query.keyword);
	});
}