//ARCHIVO:middlewares
//auth.js
const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');

const JWT_SECRET = process.env.JWT_SECRET || 'secreto_super_seguro_dev';

const autenticarToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return next(new AppError('Acceso denegado. Requiere token de autenticación.', 401));
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return next(new AppError('Token inválido o expirado.', 403));
    req.user = decoded;
    next();
  });
};

module.exports = { autenticarToken, JWT_SECRET };