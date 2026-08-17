//ARCHIVO:schemas
//prediction.schemas.js
const Joi = require('joi');

const prediccionSchema = Joi.object({
  cantidad_gallinas: Joi.number().integer().positive().required()
});

module.exports = { prediccionSchema };