import { Response } from 'express';

export const successMessage = <T>(res: Response, message?: string, data?: T) => {
  return res.status(200).json({ message, data });
};

export const sendCreated = <T>(res: Response, message: string, data?: T) => {
  return res.status(201).json({ message, data });
};

export const sendBadRequest = (res: Response, message: string) => {
  return res.status(400).json({ message });
};

export const unAuthorized = (res: Response, message: string) => {
  return res.status(401).json({ message });
};

export const forbidden = (res: Response, message: string) => {
  return res.status(403).json({ message });
};

export const sendNotFound = (res: Response, message: string) => {
  return res.status(404).json({ message });
};

export const methodNotAllowed = (res: Response, message: string) => {
  return res.status(405).json({ message });
};

export const timeOut = (res: Response, message: string) => {
  return res.status(408).json({ message });
};

export const conflict = (res: Response, message: string) => {
  return res.status(409).json({ message });
};

export const sendServerError = (res: Response, message: string) => {
  return res.status(500).json({ message });
};

export const badGateway = (res: Response, message: string) => {
  return res.status(502).json({ message });
};
