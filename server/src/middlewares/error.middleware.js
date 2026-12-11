import { ApiError } from "../utils/ApiError.js";

export const notFound = (req, res, next) => {
  next(
    new ApiError(
      404,
      `Route not found: ${req.method} ${req.originalUrl}`
    )
  );
};

export const errorHandler = (
  error,
  req,
  res,
  next
) => {
  let err = error;

  if (err.name === "ValidationError") {
    err = new ApiError(
      400,
      "Database validation failed",
      err.message
    );
  }

  if (err.name === "CastError") {
    err = new ApiError(
      400,
      "Invalid resource ID"
    );
  }

  if (err.code === 11000) {
    err = new ApiError(
      409,
      "Record already exists"
    );
  }

  if (err instanceof SyntaxError && "body" in err) {
    err = new ApiError(400, "Invalid JSON body");
  }

  if (err.name === "MulterError") {
    err = new ApiError(400, err.message);
  }

  const statusCode = err.statusCode || 500;

  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,

    message:
      statusCode >= 500
        ? "Internal server error"
        : err.message,

    ...(err.details && {
      details: err.details
    }),

    ...(process.env.NODE_ENV !== "production" &&
      statusCode >= 500 && {
        debug: error.message
      })
  });
};