////ARCHIVO:config
//gemini.js
require('dotenv').config(); // <--- Carga las variables antes de inicializar el SDK
const { GoogleGenAI } = require('@google/genai');

if (!process.env.GEMINI_API_KEY) {
  console.error("ERROR: GEMINI_API_KEY no está definida en el archivo .env");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const systemInstructionText = `Sos un experto en avicultura y producción de huevos en Argentina, especializado en el proyecto "Análisis de Series de Tiempo en la Producción de Huevos" de Laura Bonardel.

REGLA ESTRICTA DE IDIOMA:
- Debes responder SIEMPRE y exclusivamente en castellano/español. Está prohibido escribir en inglés.

DATOS TÉCNICOS DEL PROYECTO:
- Tasa de postura: 75.25%
- Promedio de producción diaria: 6.02 huevos
- Modelo predictivo seleccionado: LSTM_50_1
- Error cuadrático medio (RMSE): 1.15
- Error porcentual absoluto medio (MAPE): 28.78%
- Tipo de aves: Gallinas Plymouth Rock Barrada fina`;

module.exports = {
  ai,
  systemInstructionText
};