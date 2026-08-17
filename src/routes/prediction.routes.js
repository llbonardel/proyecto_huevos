//ARCHIVO:routes
//prediction.routes.js
//Aplica una escalación lineal de la predicción base de un modelo LSTM (5.10 huevos/día para 8 gallinas) y ajusta el margen de error (RMSE) proporcionalmente a la raíz cuadrada del factor de escala.
const express = require('express');
const { autenticarToken } = require('../middlewares/auth');
const validarEsquema = require('../middlewares/validate');
const { prediccionSchema } = require('../schemas/prediction.schemas');

const router = express.Router();

/**
 * Función auxiliar para redondeo numérico preciso a N decimales
 */
const redondear = (valor, decimales = 2) => {
  return Number(Math.round(valor + 'e' + decimales) + 'e-' + decimales);
};

router.post('/prediccion', autenticarToken, validarEsquema(prediccionSchema), (req, res, next) => {
  try {
    const numGallinas = parseInt(req.body.cantidad_gallinas, 10);

    // Salvaguarda: validar que sea un entero positivo
    if (isNaN(numGallinas) || numGallinas <= 0) {
      return res.status(400).json({
        status: "error",
        mensaje: "La cantidad de gallinas debe ser un número entero positivo mayor a cero."
      });
    }

    // Constantes del modelo base
    const PREDICCION_BASE_LSTM = 5.10;
    const RMSE_BASE = 1.15;
    const GALLINAS_BASE = 8;

    // Escalado proporcional y de varianza
    const factorEscala = numGallinas / GALLINAS_BASE;
    const huevosEstimados = redondear(PREDICCION_BASE_LSTM * factorEscala, 2);
    const rmseAjustado = redondear(RMSE_BASE * Math.sqrt(factorEscala), 2);

    // Rangos probables de producción diaria
    const minimoEsperado = Math.max(0, Math.floor(huevosEstimados - rmseAjustado));
    const maximoEsperado = Math.ceil(huevosEstimados + rmseAjustado);

    // Proyecciones temporales
    const estimadoSemanal = Math.round(huevosEstimados * 7);
    const estimadoMensual = Math.round(huevosEstimados * 30);

    res.json({
      status: "success",
      solicitado_por: req.user.email,
      modelo_aplicado: {
        nombre: "LSTM_50_1 (RNNModel)",
        estudio_origen: "8 gallinas Plymouth Rock Barrada (97 días)",
        rmse_modelo_original: RMSE_BASE
      },
      entrada: { cantidad_gallinas: numGallinas },
      resultados: {
        estimacion_diaria: {
          huevos_punto_exacto: huevosEstimados,
          rango_probable: {
            minimo: minimoEsperado,
            maximo: maximoEsperado,
            margen_error_rmse: rmseAjustado
          }
        },
        proyecciones: {
          semanal_estimado: estimadoSemanal,
          mensual_estimado_30d: estimadoMensual
        }
      }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;