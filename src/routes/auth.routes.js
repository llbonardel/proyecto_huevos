//ARCHIVO:routes
//auth.routes.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const validarEsquema = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../schemas/auth.schemas');
const { usersDB } = require('../data/dataset');
const AppError = require('../utils/AppError');
const { JWT_SECRET } = require('../middlewares/auth');

const router = express.Router();

router.post('/register', validarEsquema(registerSchema), async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = usersDB.find(u => u.email === email);
    if (existingUser) {
      throw new AppError('El correo electrónico ya está registrado.', 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: usersDB.length + 1, name, email, password: hashedPassword };
    usersDB.push(newUser);

    return res.status(201).json({
      status: "success",
      message: 'Usuario registrado exitosamente',
      user: { id: newUser.id, name: newUser.name, email: newUser.email }
    });
  } catch (error) {
    next(error);
  }
});

router.post('/login', validarEsquema(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = usersDB.find(u => u.email === email);

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new AppError('Credenciales incorrectas.', 401);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({
      status: "success",
      token
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;