// A logger for just about everything
const winston = require("winston");
const { context, trace } = require("@opentelemetry/api"); //uses OTEL context to enrich logs with trace information

// https://github.com/winstonjs/winston?tab=readme-ov-file#logging-levels
const LOG_LEVEL = process.env.LOG_LEVEL || "info";

// Custom JSON formatter with trace context
const customFormat = winston.format.printf(({ level, message, timestamp }) => {
  const activeSpan = trace.getSpan(context.active());
  const spanContext = activeSpan ? activeSpan.spanContext() : {};

  return JSON.stringify({
    timestamp,
    level,
    message,
    trace_id: spanContext.traceId || "missing_trace_id",
    span_id: spanContext.spanId || "missing_span_id",
  });
});

const logger = winston.createLogger({
  level: LOG_LEVEL,
  // format: winston.format.json(), # Default JSON format
  format: winston.format.combine(winston.format.timestamp(), customFormat),
  defaultMeta: { service: "notification-service" },
  transports: [
    new winston.transports.Console({ level: LOG_LEVEL, forceConsole: true })
  ],
});

module.exports = logger;
