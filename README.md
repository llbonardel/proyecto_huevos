# PROYECTO_HUEVOS

Un servidor backend en **Node.js** e **Express 5** para el proyecto *"Análisis de Series de Tiempo en la Producción de Huevos"*. Incorpora autenticación mediante **JWT**, validación de esquemas con **Joi**, métricas/predicciones de Machine Learning / Deep Learning e integración con la API de **Google Gemini**.

---

## 📋 Tabla de Contenidos

- [PROYECTO\_HUEVOS](#proyecto_huevos)
  - [📋 Tabla de Contenidos](#-tabla-de-contenidos)
  - [🚀 Características](#-características)
  - [🛠️ Requisitos Previos](#️-requisitos-previos)
  - [⚙️ Instalación](#️-instalación)
  - [🔑 Variables de Entorno](#-variables-de-entorno)
  - [📁 Estructura del Proyecto](#-estructura-del-proyecto)
  - [📡 Documentación de Endpoints (`/api/v1`)](#-documentación-de-endpoints-apiv1)
    - [🔐 Autenticación (`/auth`)](#-autenticación-auth)
      - [`POST /api/v1/auth/register`](#post-apiv1authregister)
      - [`POST /api/v1/auth/login`](#post-apiv1authlogin)
    - [📊 Machine Learning y Análisis (`/`)](#-machine-learning-y-análisis-)
      - [`GET /api/v1/contexto`](#get-apiv1contexto)
      - [`GET /api/v1/estacionalidad`](#get-apiv1estacionalidad)
      - [`GET /api/v1/descriptivas`](#get-apiv1descriptivas)
      - [`GET /api/v1/modelos/ml`](#get-apiv1modelosml)
      - [`GET /api/v1/modelos/buscar`](#get-apiv1modelosbuscar)
      - [`GET /api/v1/modelos/deep-learning`](#get-apiv1modelosdeep-learning)
      - [`GET /api/v1/modelos/veredicto`](#get-apiv1modelosveredicto)
    - [🔮 Predicciones Protegidas (`/prediccion`)](#-predicciones-protegidas-prediccion)
      - [`POST /api/v1/prediccion`](#post-apiv1prediccion)
    - [🤖 Asistente de IA / Chat (`/chat-support`)](#-asistente-de-ia--chat-chat-support)
      - [`POST /api/v1/chat-support`](#post-apiv1chat-support)
      - [`GET /api/v1/chat-support/historial`](#get-apiv1chat-supporthistorial)
  - [🛡️ Seguridad y Manejo de Errores](#️-seguridad-y-manejo-de-errores)

---

## 🚀 Características

- **Servidor HTTP:** Construido con `Express v5`.
- **Análisis y Predicción:** Exposición de métricas descriptivas, comparativa de modelos de Machine Learning (Random Forest, SVM, XGBoost) y Deep Learning (LSTM, TCN, N-BEATS, Transformer).
- **Modelo Predictivo Ajustado:** Algoritmo lineal y de varianza cuadrática para estimar producción según cantidad de gallinas basado en el modelo `LSTM_50_1`.
- **Integración con IA:** Conexión con la API de Google Gemini (`gemini-3.7-flash`) con *System Instructions* personalizadas para el dominio avícola.
- **Autenticación y Seguridad:** Hash de contraseñas con `bcrypt` y protección de rutas mediante tokens `JWT`.
- **Validación Estricta:** Validación de cuerpos HTTP (`req.body`) con esquemas `Joi`.
- **Manejo de Errores Centralizado:** Respuestas de error estandarizadas (`AppError`) e interceptor para rutas no encontradas (`404`).

---

## 🛠️ Requisitos Previos

Asegúrate de contar con las siguientes herramientas en tu entorno local:

- **Node.js**: `v20.0.0` o superior (necesario para compatibilidad con Fetch API nativo y el SDK `@google/genai`).
- **npm**: `v9` o superior.
- **Clave de API de Google Gemini** (obtenida desde [Google AI Studio](https://aistudio.google.com/)).

---

## ⚙️ Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/PROYECTO_HUEVOS.git
   cd PROYECTO_HUEVOS
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto basándote en la sección siguiente.

4. **Iniciar el servidor:**
   - **Modo desarrollo (con nodemon / watch):**
     ```bash
     npm run dev
     ```
   - **Modo producción:**
     ```bash
     npm start
     ```

---

## 🔑 Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con la siguiente estructura:

```env
PORT=3000
JWT_SECRET=tu_secreto_super_seguro
GEMINI_API_KEY=tu_api_key_de_gemini
NODE_ENV=development
```

---

## 📁 Estructura del Proyecto

```text
PROYECTO_HUEVOS/
├── .env
├── .gitignore
├── package.json
├── README.md
├── server.js                  # Punto de entrada de la aplicación Express
└── src/
    ├── config/
    │   └── gemini.js          # Configuración del SDK de Gemini y System Instructions
    ├── data/
    │   └── dataset.js         # Base de datos ficticia en memoria y métricas del estudio
    ├── middlewares/
    │   ├── auth.js            # Middleware de verificación del token JWT
    │   ├── error.middleware.js# Interceptores de rutas 404 y manejador global de errores
    │   └── validate.js        # Middleware genérico de validación de esquemas Joi
    ├── routes/
    │   ├── auth.routes.js     # Rutas de registro e inicio de sesión
    │   ├── chat.routes.js     # Rutas para interacción con la IA y lectura del historial
    │   ├── ml.routes.js       # Rutas de contexto, EDA y consulta de modelos ML/DL
    │   └── prediction.routes.js # Endpoint protegido para cálculo predictivo
    ├── schemas/
    │   ├── auth.schemas.js    # Esquemas Joi para registro y login
    │   ├── chat.schemas.js    # Esquema Joi para validación de preguntas
    │   └── prediction.schemas.js # Esquema Joi para cantidad de gallinas
    └── utils/
        └── AppError.js        # Clase de error operacional personalizada

```

---

## 📡 Documentación de Endpoints (`/api/v1`)

### 🔐 Autenticación (`/auth`)

#### `POST /api/v1/auth/register`
Registra un nuevo usuario en el sistema.
- **Cuerpo de la petición (`application/json`):**
  ```json
  {
   "name": "Laura",
   "email": "usuario@ejemplo.com",
   "password": "Password123"
  }
  ```
- **Respuesta:**
  ```json
   {
    "status": "success",
    "message": "Usuario registrado exitosamente",
    "user": {
        "id": 1,
        "name": "Laura",
        "email": "usuario@ejemplo.com"
    }
   }
  ```
#### `POST /api/v1/auth/login`
Autentica un usuario existente y devuelve un Token JWT.
- **Cuerpo de la petición (`application/json`):**
  ```json
  {
   "email": "usuario@ejemplo.com",
   "password": "Password123"
  }
  ```
- **Respuesta:**
  ```json
  {
  "status": "success",
  "token": "eyJhbGciOiJIUY..."
  }
  ```

---

### 📊 Machine Learning y Análisis (`/`)

#### `GET /api/v1/contexto`
Obtiene informacion general del estudio.
- **Respuesta:**
  ```json
  {
  "titulo": "Análisis de Series de Tiempo en la Producción de Huevos",
  "autor": "Laura Bonardel",
  "sujetos": "8 gallinas Plymouth Rock Barrada fina",
  "sistema": "Libre pastoreo / Dieta balanceada (gallinas felices)",
  "edad_postura": "6 gallinas de primera postura y 2 de segunda postura",
  "periodo": "15/08/2025 al 19/11/2025 (97 días)",
  "benchmark_raza_anual": "200 - 280 huevos por ave (referencia genética)",
  "ciclo_postura": "Pico de producción en primavera-verano por fotoperiodo favorable.",
  "caracteristicas_generales": "Aves de doble propósito, rústicas y adaptables."
  }
  ```
 
#### `GET /api/v1/estacionalidad`
Obtiene el rendimientos según la época del año.
- **Respuesta:**
 ```json
  {
  "status": "success",
  "analisis_estacional": {
    "primavera_verano": {
      "periodo": "2025-08-15 a 2025-11-19",
      "dias_registrados": 97,
      "produccion_promedio_diaria": 6.02,
      "tasa_postura": "75.25%",
      "minimo_diario": 2,
      "maximo_diario": 8,
      "desviacion_estandar": 1.41,
      "observacion": "Datos reales registrados durante 97 días para un lote de 8 gallinas Plymouth Rock Barrada Fina."
      }
    }
   }
 ```
#### `GET /api/v1/descriptivas`
Análisis descriptivo general de los datos.
- **Respuesta:**
 ```json
 {
  "registros_totales": 97,
  "media_diaria": 6.02,
  "desviacion_estandar": 1.41,
  "minimo": 2,
  "cuartil_1": 5,
  "mediana_q2": 6,
  "cuartil_3": 7,
  "maximo": 8,
  "tasa_postura_promedio": "75.25%",
  "rango_68_porcentaje_dias": "4.61 a 7.43 huevos"
 }
 ```
#### `GET /api/v1/modelos/ml`
Muestra los parámetros calculados de diferentes modelos de Machine Learning Tradicionales, realizando una clasificación del desempeño.
- **Respuesta:**
 ```json
 {
  "evaluacion": "Comparativa de Modelos de ML",
  "metricas": [
    {
      "modelo": "Random Forest (Walk-Forward Validation)",
      "mae": 1.4,
      "desempeno": "Excelente"
    },
    {
      "modelo": "Support Vector Machine (SVM)",
      "mae": 1.51,
      "desempeno": "Bueno"
    },
    {
      "modelo": "Random Forest (con Diferenciación)",
      "mae": 1.6,
      "desempeno": "Regular"
    },
    {
      "modelo": "Gradient Boosting (XGBoost)",
      "mae": 3.49,
      "desempeno": "Deficiente"
    }
  ]
 }
 ```
#### `GET /api/v1/modelos/buscar`
Filtra modelos de ML.
```text
EJEMPLOS DE FILTRO:
1.Filtrar solo por desempeño (desempeno):
 GET /api/v1/modelos/buscar?desempeno=Deficiente
 (el código aplica .toLowerCase().trim(), así que no le afectan las mayúsculas o espacios extra).
2.Filtrar por error absoluto medio máximo (mae)
 GET /api/v1/modelos/buscar?mae=0.5
Evalúa m.mae <= 0.5 y devuelve solo los modelos que tengan un MAE igual o inferior a 0.5.
3.Limitar la cantidad de resultados (limite)
 GET /api/v1/modelos/buscar?limite=2
Aplica .slice(0, 2) y extrae únicamente los primeros 2 modelos de la lista
4.Combinación completa de filtros
 GET api/v1/modelos/buscar?desempeno=Bueno&mae=1.51&limite=1
Busca modelos con desempeño "Bueno", un MAE<=1.51 y devuelve solo el primer resultado de la coincidencia.
```
#### `GET /api/v1/modelos/deep-learning`
Muestra los modelos de Deep-Learning analizados, permitiendo realizar busquedas y filtros.
- **Parámetros de la Ruta:**

| Parámetro | Tipo | Valores permitidos / Formato | Ejemplo |
| :--- | :--- | :--- | :--- |
| **nombre** | String | Coincidencia parcial (case-insensitive) | lstm, gru, dense |
| **max_rmse** | Float / Int | Límite superior para el RMSE (<=) | 0.5, 1.2 |
| **max_mape** | Float / Int | Límite superior para el MAPE (<=) | 5.0, 10 |
| **ordenar** | String | rmse_asc, rmse_desc, mape_asc, mape_desc | rmse_asc |
| **limite** | Int | Número entero mayor a 0 | 3, 5 |

```text
EJEMPLOS:
1.Obtener el Top 3 con menor RMSE
 GET api/v1/modelos/deep-learning?ordenar=rmse_asc&limite=3
2.Buscar modelos "LSTM" con RMSE <= 0.50 y MAPE<= 5%, ordenados por MAPE ascendente
 GET api/v1/modelos/deep-learning?nombre=lstm&max_rmse=0.50&max_mape=5&ordenar=mape_asc
3.Filtrar por MAPE máximo de 8% y devolver los 2 peores RMSE (Descendente)
 GET api/v1/modelos/deep-learning?max_mape=8&ordenar=rmse_desc&limite=2
4.Consulta con todos los filtros combinados:
 GET /api/v1/modelos/deeplearningnombre=lstm&max_rmse=0.45&max_mape=4.5&ordenar=rmse_asc&limite=2
```
#### `GET /api/v1/modelos/veredicto`
Conclusión final del modelo seleccionado.
- **Respuesta:**
 ```json
 {
  "modelo_seleccionado": "LSTM Estándar (LSTM_50_1)",
  "razon": "Equilibrio óptimo entre robustez arquitectónica (67.2K parámetros) frente a la extrema simplicidad de TCN (0.353K).",
  "observacion_general": "Todos los modelos de Deep Learning mostraron una ligera tendencia a la sobreestimación respecto al dato real."
 }
```
---

### 🔮 Predicciones Protegidas (`/prediccion`)
*Requiere encabezado `Authorization: Bearer <JWT_TOKEN>`*

#### `POST /api/v1/prediccion`
Genera una estimación de producción de huevos basada en la cantidad de gallinas ingresadas.
- **Cuerpo de la petición (`application/json`):**
  ```json
  {
    "cantidad_gallinas": 15
  }
  ```
---

### 🤖 Asistente de IA / Chat (`/chat-support`)
*Requiere encabezado `Authorization: Bearer <JWT_TOKEN>`*

#### `POST /api/v1/chat-support`
Interactúa con el asistente de Inteligencia Artificial especializado en producción avícola.
- **Cuerpo de la petición (`application/json`):**
  ```json
  {
  "userQuestion": "Hola, ¿cuál el modelo ganador y su margen de error?"
  }
- **Respuesta:**
```json
 {
  "success": true,
  "data": "El modelo predictivo ganador en el proyecto de análisis de series de tiempo es el **LSTM_50_1**.\n\nEn cuanto a sus márgenes de error, presenta los siguientes resultados:\n\n* **RMSE (Error Cuadrático Medio):** **1.15** huevos.\n* **MAPE (Error Porcentual Absoluto Medio):** **28.78%**."
}
  ```
#### `GET /api/v1/chat-support/historial`
Historial de consultas al chat IA.
- **Respuesta:**
```json
{
  "status": "success",
  "total_consultas": 1,
  "historial": [
    {
      "fecha": "2026-08-16T23:30:33.017Z",
      "pregunta": "Hola, ¿cuál el modelo ganador y su margen de error?",
      "respuesta": "El modelo predictivo ganador en el proyecto de análisis de series de tiempo es el **LSTM_50_1**.\n\nEn cuanto a sus márgenes de error, presenta los siguientes resultados:\n\n* **RMSE (Error Cuadrático Medio):** **1.15** huevos.\n* **MAPE (Error Porcentual Absoluto Medio):** **28.78%**."
    }
  ]
}
```
---

## 🛡️ Seguridad y Manejo de Errores

- **Protección JWT:** Las rutas protegidas verifican la presencia y validez del token en los headers mediante un middleware dedicado.
- **Validación con Joi:** Previene la inyección de datos malformados rechazando peticiones inválidas con código `400 Bad Request`.
- **Manejo Centralizado de Errores:** Todos los errores asíncronos y operacionales son gestionados centralizadamente retornando un formato consistente:
  ```json
  {
    "status": "error",
    "message": "Descripción detallada del error"
  }
  ```