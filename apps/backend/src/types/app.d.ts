declare namespace NodeJS {
	interface ProcessEnv {
		NODE_ENV: "development" | "production";
		PORT: string;
		HOST: string;
		DATABASE_URL: string;
		REDIS_URI: string;
	}
}
