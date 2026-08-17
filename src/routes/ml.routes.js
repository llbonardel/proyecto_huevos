//ARCHIVO:routes
//ml.routes.js
const express = require('express');
const { metricasML, modelosDL, datosEstacionales } = require('../data/dataset');

const router = express.Router();

router.get('/contexto', (req, res) => {
  res.json({
    titulo: "Análisis de Series de Tiempo en la Producción de Huevos",
    autor: "Laura Bonardel",
    sujetos: "8 gallinas Plymouth Rock Barrada fina",
    sistema: "Libre pastoreo / Dieta balanceada (gallinas felices)",
    edad_postura: "6 gallinas de primera postura y 2 de segunda postura",
    periodo: "15/08/2025 al 19/11/2025 (97 días)",
    benchmark_raza_anual: "200 - 280 huevos por ave (referencia genética)",
    ciclo_postura: "Pico de producción en primavera-verano por fotoperiodo favorable.",
    caracteristicas_generales: "Aves de doble propósito, rústicas y adaptables."
  });
});


router.get('/estacionalidad', (req, res) => {
  res.json({
    status: "success",
    analisis_estacional: datosEstacionales
  });
});

router.get('/eda/descriptivas', (req, res) => {
  res.json({
    registros_totales: 97,
    media_diaria: 6.02,
    desviacion_estandar: 1.41,
    minimo: 2.0,
    cuartil_1: 5.0,
    mediana_q2: 6.0,
    cuartil_3: 7.0,
    maximo: 8.0,
    tasa_postura_promedio: "75.25%",
    rango_68_porcentaje_dias: "4.61 a 7.43 huevos"
  });
});

router.get('/modelos/ml', (req, res) => {
  res.json({
    evaluacion: "Comparativa de Modelos de ML",
    metricas: metricasML
  });
});

router.get('/modelos/buscar', (req, res) => {
  const { desempeno, mae, limite } = req.query;
  let metricasFiltradas = [...metricasML];

  if (desempeno) {
    metricasFiltradas = metricasFiltradas.filter(m => 
      m.desempeno.toLowerCase().trim() === desempeno.toLowerCase().trim()
    );
  }

  if (mae) {
    const maeLimite = parseFloat(mae);
    if (!isNaN(maeLimite)) {
      metricasFiltradas = metricasFiltradas.filter(m => m.mae <= maeLimite);
    }
  }

  if (limite) {
    const cantidad = parseInt(limite);
    if (!isNaN(cantidad) && cantidad > 0) {
      metricasFiltradas = metricasFiltradas.slice(0, cantidad);
    }
  }

  res.json({
    evaluacion: "Comparativa de Modelos de ML (Filtrado)",
    totalResultados: metricasFiltradas.length,
    metricas: metricasFiltradas
  });
});

router.get('/modelos/deep-learning', (req, res) => {
  const { nombre, max_rmse, max_mape, ordenar, limite } = req.query;
  let modelosFiltrados = [...modelosDL];

  if (nombre) {
    modelosFiltrados = modelosFiltrados.filter(m => 
      m.modelo.toLowerCase().includes(nombre.toLowerCase().trim())
    );
  }

  if (max_rmse) {
    const umbralRmse = parseFloat(max_rmse);
    if (!isNaN(umbralRmse)) {
      modelosFiltrados = modelosFiltrados.filter(m => m.rmse <= umbralRmse);
    }
  }

  if (max_mape) {
    const umbralMape = parseFloat(max_mape);
    if (!isNaN(umbralMape)) {
      modelosFiltrados = modelosFiltrados.filter(m => parseFloat(m.mape) <= umbralMape);
    }
  }

  if (ordenar === 'rmse_asc') {
    modelosFiltrados.sort((a, b) => a.rmse - b.rmse);
  } else if (ordenar === 'rmse_desc') {
    modelosFiltrados.sort((a, b) => b.rmse - a.rmse);
  } else if (ordenar === 'mape_asc') {
    modelosFiltrados.sort((a, b) => parseFloat(a.mape) - parseFloat(b.mape));
  } else if (ordenar === 'mape_desc') {
    modelosFiltrados.sort((a, b) => parseFloat(b.mape) - parseFloat(a.mape));
  }

  if (limite) {
    const cantidad = parseInt(limite);
    if (!isNaN(cantidad) && cantidad > 0) {
      modelosFiltrados = modelosFiltrados.slice(0, cantidad);
    }
  }

  res.json({
    evaluacion: "Modelos Basados en Redes Neuronales (Predicción a 1 día)",
    valor_real_testeo: 4.0,
    total_resultados: modelosFiltrados.length,
    modelos: modelosFiltrados
  });
});

router.get('/modelos/veredicto', (req, res) => {
  res.json({
    modelo_seleccionado: "LSTM Estándar (LSTM_50_1)",
    razon: "Equilibrio óptimo entre robustez arquitectónica (67.2K parámetros) frente a la extrema simplicidad de TCN (0.353K).",
    observacion_general: "Todos los modelos de Deep Learning mostraron una ligera tendencia a la sobreestimación respecto al dato real."
  });
});

module.exports = router;