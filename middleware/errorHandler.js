import winston from 'winston';

const logger = winston.createLogger({
  level: 'error',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [new winston.transports.Console()],
});

const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Internal Server Error';
  if (statusCode >= 500) {
    logger.error({ status: statusCode, message, path: req.originalUrl });
  }
  res.status(statusCode).json({ message });
};

export default errorHandler;
