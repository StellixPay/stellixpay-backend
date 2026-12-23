import { randomUUID } from "crypto";
import { RequestHandler } from "express";

const REQUEST_ID_HEADER = "X-Request-Id";
const VALID_REQUEST_ID = /^[A-Za-z0-9._-]{1,128}$/;

/**
 * Adds a correlation id to every request and response.
 *
 * Reuses a valid incoming X-Request-Id header, otherwise generates a UUID v4.
 * The id is exposed on res.locals.requestId and echoed in the response header.
 */
export const requestIdMiddleware: RequestHandler = (req, res, next) => {
  const incoming = req.header(REQUEST_ID_HEADER);
  const requestId =
    incoming && VALID_REQUEST_ID.test(incoming) ? incoming : randomUUID();

  res.locals.requestId = requestId;
  res.setHeader(REQUEST_ID_HEADER, requestId);

  next();
};

export default requestIdMiddleware;
