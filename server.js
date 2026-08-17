//ARCHIVO PRINCIPAL DEL SERVIDOR BACKEND
//server.js
require('dotenv').config();
const express = require('express');

// Importación de Middleware Globales y Manejo de Errores
const { notFound, errorHandler } = require('./src/middlewares/error.middleware');

// Importación de Rutas
const authRoutes = require('./src/routes/auth.routes');
const mlRoutes = require('./src/routes/ml.routes');
const predictionRoutes = require('./src/routes/prediction.routes');
const chatRoutes = require('./src/routes/chat.routes');

const app = express();
const PORT = process.env.PORT || 3000;
const API_PREFIX = '/api/v1';

// Middlewares iniciales
app.disable('x-powered-by');
app.use(express.json());

// Documentación básica del API
app.get(API_PREFIX, (req, res) => {
  res.json({
    name: 'API de Producción de Huevos y Series de Tiempo (Ampliada)',
    version: '1.1.0',
    endpoints: {
      [`POST ${API_PREFIX}/auth/register`]: 'Registro de nuevos usuarios',
      [`POST ${API_PREFIX}/auth/login`]: 'Inicio de sesión y obtención de Token JWT',
      [`GET ${API_PREFIX}/contexto`]: 'Información general del estudio',
      [`GET ${API_PREFIX}/estacionalidad`]: 'Rendimiento según época del año',
      [`GET ${API_PREFIX}/eda/descriptivas`]: 'Estadísticas descriptivas (EDA)',
      [`GET ${API_PREFIX}/modelos/ml`]: 'Modelos de Machine Learning Tradicionales',
      [`GET ${API_PREFIX}/modelos/buscar`]: 'Filtra modelos ML (?desempeno=String&mae=Float&limite=Int)',
      [`GET ${API_PREFIX}/modelos/deep-learning`]: 'Modelos DL con filtros y ordenamiento',
      [`GET ${API_PREFIX}/modelos/veredicto`]: 'Conclusión y modelo seleccionado',
      [`POST ${API_PREFIX}/prediccion`]: 'Estimación basada en LSTM_50_1 (Requiere Auth JWT)',
      [`POST ${API_PREFIX}/chat-support`]: 'Asistente IA interactivo',
      [`GET ${API_PREFIX}/chat-support/historial`]: 'Historial de consultas al chat IA'
    }
  });
});

// Registro de Grupos de Rutas
app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(API_PREFIX, mlRoutes);
app.use(API_PREFIX, predictionRoutes);
app.use(API_PREFIX, chatRoutes);

// Manejo de 404 y Errores Centralizados
app.use(notFound);
app.use(errorHandler);

// Inicialización del Servidor
app.listen(PORT, () => {
  console.log(`Servidor Backend corriendo en http://localhost:${PORT}${API_PREFIX}`);
});
