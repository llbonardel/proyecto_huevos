//ARCHIVO:middlewares
//validate.js
const AppError = require('../utils/AppError');

const validarEsquema = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const mensaje = error.details.map(d => d.message).join(', ');
    return next(new AppError(mensaje, 400));
  }
  next();
};

module.exports = validarEsquema;