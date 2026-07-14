const STATUS_MESSAGES = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  409: 'Conflict',
  500: 'Internal Server Error',
};

class ApiError extends Error {
  constructor(statusCode, message = STATUS_MESSAGES[statusCode] || 'Unknown Error') {
    super(message);
    this.status = statusCode;
  }
}

export default ApiError;
