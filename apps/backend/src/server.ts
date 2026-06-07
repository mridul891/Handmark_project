import express, { type Express } from "express";
import helmet from "helmet";
import { pino } from "pino";
import { v1Router } from "./api/v1/v1Router.js";
import errorHandler from "./middlewares/errorHandler.js";
import requestLogger from "./middlewares/requestLogger.js";

const logger = pino({ name: "server start" });
const app: Express = express();

// Set the application to trust the reverse proxy
app.set("trust proxy", true);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(helmet());

// Request logging
app.use(requestLogger);

// Routes
app.use("/api/v1", v1Router);

// Error handlers
app.use(errorHandler());

export { app, logger };
