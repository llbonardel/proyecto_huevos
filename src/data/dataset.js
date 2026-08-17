//ARCHIVO:data
// dataset.js
const metricasML = [
  { modelo: "Random Forest (Walk-Forward Validation)", mae: 1.40, desempeno: "Excelente" },
  { modelo: "Support Vector Machine (SVM)", mae: 1.51, desempeno: "Bueno" },
  { modelo: "Random Forest (con Diferenciación)", mae: 1.60, desempeno: "Regular" },
  { modelo: "Gradient Boosting (XGBoost)", mae: 3.49, desempeno: "Deficiente"}
];

const modelosDL = [
  { modelo: "TCN (Temporal Convolutional Network)", rmse: 1.13, mape: "28.18%", prediccion: 5.12, parametros: "0.353K" },
  { modelo: "LSTM_50_1 (RNNModel)", rmse: 1.15, mape: "28.78%", prediccion: 5.10, parametros: "67.2K" },
  { modelo: "N-BEATS", rmse: 1.25, mape: "31.34%", prediccion: 5.25, parametros: "76.0K" },
  { modelo: "BlockRNNModel (LSTM 50_24)", rmse: 1.42, mape: "35.59%", prediccion: 5.40, parametros: "67.2K" },
  { modelo: "Transformer", rmse: 2.48, mape: "62.01%", prediccion: 6.48, parametros: "239.0K" }
];

const datosEstacionales = {
  primavera_verano: {
    periodo: "2025-08-15 a 2025-11-19",
    dias_registrados: 97,
    produccion_promedio_diaria: 6.02,
    tasa_postura: "75.25%",
    minimo_diario: 2.00,
    maximo_diario: 8.00,
    desviacion_estandar: 1.41,
    observacion: "Datos reales registrados durante 97 días para un lote de 8 gallinas Plymouth Rock Barrada Fina."
  }
};

const usersDB = [];
const chatHistory = [];

module.exports = {
  metricasML,
  modelosDL,
  datosEstacionales,
  usersDB,
  chatHistory
};