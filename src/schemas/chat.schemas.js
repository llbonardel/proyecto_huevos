//ARCHIVO:schemas
//chat.schemas.js
const Joi = require('joi');

const chatSchema = Joi.object({
  userQuestion: Joi.string().min(3).required()
});

module.exports = { chatSchema };