import Fastify from 'fastify'
import { WikiRoutes } from "./routes/wiki";

const app = Fastify()

app.register(WikiRoutes);

app.listen({
	port:8080
});