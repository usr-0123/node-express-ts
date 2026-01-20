import { Request, Response } from "express";
import { getStatus } from "./health.service";
import { successMessage } from "../../../helpers/httpFunctions";

export const checkHealth = (_req: Request, res: Response) => {
    successMessage(res, "Success", getStatus());
};