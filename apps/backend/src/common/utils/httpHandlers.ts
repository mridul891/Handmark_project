import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import type { ZodError, ZodType } from "zod";

import { ServiceResponse } from "./serviceResponse.js";

export const handleServiceResponse = <T>(
	serviceResponse: ServiceResponse<T>,
	response: Response,
) => {
	return response.status(serviceResponse.statusCode).send(serviceResponse);
};

export const validateRequest =
	(schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
		try {
			schema.parse({
				body: req.body ?? {},
				query: req.query ?? {},
				params: req.params ?? {},
			});
			next();
		} catch (err) {
			const errorMessage = `Invalid input: ${(err as ZodError).issues.map((issue) => issue.message).join(", ")}`;
			const statusCode = StatusCodes.BAD_REQUEST;
			const serviceResponse = ServiceResponse.failure(
				errorMessage,
				null,
				statusCode,
			);
			return handleServiceResponse(serviceResponse, res);
		}
	};
