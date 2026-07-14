import ApiError from '../helpers/ApiError.js';

const routeNotFound = (req, res, next) => {
  next(new ApiError(404, `Маршрут ${req.method} ${req.originalUrl} не знайдено`));
};

export default routeNotFound;
