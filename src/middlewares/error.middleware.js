//ARCHIVO:middlewares
//error.middleware.js
const AppError = require('../utils/AppError');

const notFound = (req, res, next) => {
  next(new AppError(`Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404));
};

const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  console.error(err.stack);
  res.status(status).json({
    status: err.status || 'error',
    error: err.message || 'Internal Server Error'
  });
};

module.exports = { notFound, errorHandler };