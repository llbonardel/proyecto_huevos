//ARCHIVO:routes
//chat.routes.js
const express = require('express');
const validarEsquema = require('../middlewares/validate');
const { chatSchema } = require('../schemas/chat.schemas');
const { systemInstructionText } = require('../config/gemini');
const { chatHistory } = require('../data/dataset');

const router = express.Router();

router.post('/chat-support', validarEsquema(chatSchema), async (req, res, next) => {
  try {
    const { userQuestion } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.7-flash:generateContent?key=${apiKey}`;;
    const apiResponse = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemInstructionText }]
        },
        contents: [
          {
            parts: [{ text: userQuestion }]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 2000
        }
      })
    });

    const data = await apiResponse.json();

    if (!apiResponse.ok) {
      console.error("Error devuelto por Google API:", data);
      return res.status(apiResponse.status).json({
        success: false,
        error: data.error?.message || "Error al comunicarse con la API"
      });
    }

    const chatResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sin respuesta generada";

    chatHistory.push({
      fecha: new Date().toISOString(),
      pregunta: userQuestion,
      respuesta: chatResponse
    });

    return res.status(200).json({
      success: true,
      data: chatResponse
    });

  } catch (error) {
    console.error("Error interno:", error);
    next(error);
  }
});

router.get('/chat-support/historial', (req, res) => {
  res.json({
    status: "success",
    total_consultas: chatHistory.length,
    historial: chatHistory
  });
});

module.exports = router;
