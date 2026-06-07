import { closeDatabase, connectDatabase } from "./config/db.js";
import { redis } from "./config/redis.js";
import { app, logger } from "./server.js";

const PORT = process.env.PORT || 8000;
const HOST = process.env.HOST || "localhost";
const NODE_ENV = process.env.NODE_ENV || "development";

const server = await (async () => {
	try {
		await connectDatabase();
		logger.info("Database connected");

		await redis.connect();
		logger.info("Redis connected");

		return app.listen(PORT, () => {
			logger.info(
				`Server (${NODE_ENV}) running on port http://${HOST}:${PORT}`,
			);
		});
	} catch (error) {
		logger.error({ error }, "Unable to connect to database");
		await closeDatabase().catch((closeError) => {
			logger.error({ error: closeError }, "Unable to close database pool");
		});

		logger.error({ error }, "Unable to connect to Redis");
		await redis.quit().catch((redisError) => {
			logger.error({ error: redisError }, "Unable to quit Redis client");
		});
		process.exit(1);
	}
})();

const onCloseSignal = () => {
	logger.info("sigint received, shutting down");
	server.close(async () => {
		await closeDatabase();
		logger.info("server closed");

		await redis.quit();
		logger.info("redis client closed");

		process.exit();
	});
	setTimeout(() => process.exit(1), 10000).unref(); // Force shutdown after 10s
};

process.on("SIGINT", onCloseSignal);
process.on("SIGTERM", onCloseSignal);
