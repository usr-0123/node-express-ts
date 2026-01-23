import { Request, Response, NextFunction } from "express";
import { logger } from "../utils/logger";
import { sendServerError } from "../helpers/httpFunctions";

export const errorHandler = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    logger.error(err);
    sendServerError(res, err.message || "Internal server error");
};