const express = require("express");
const emailController = require("./controllers/emailController");
const healthCheckController = require("./controllers/healthCheckController");
const morgan = require("morgan");
const logger = require("./config/logger");

const app = express();

const expressParserLimit = process.env.EXPRESS_PARSER_LIMIT || "10mb";

// Increase the body parser limit
app.use(express.json({ limit: expressParserLimit }));
app.use(express.urlencoded({ limit: expressParserLimit, extended: true })); // Handle URL-encoded bodies with extended option

// Use Morgan for logging HTTP requests in JSON format
app.use(
  morgan((tokens, req, res) =>
    JSON.stringify({
      method: tokens.method(req, res),
      url: tokens.url(req, res),
      status: tokens.status(req, res),
      contentLength: tokens.res(req, res, "content-length"),
      responseTime: tokens["response-time"](req, res) + "ms",
    })
  )
);
// TODO: Add rate limiting and other middlewares as needed
app.use("/healthcheck", healthCheckController);
app.use("/email", emailController);

// Global error handler for uncaught exceptions
process.on("uncaughtException", (error) => {
  logger.error("Uncaught exception", { stack: error.stack });
  process.exit(1); // Exiting the process is a common practice on uncaught exceptions
});

module.exports = app;
