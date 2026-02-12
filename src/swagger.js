const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Projeto Back',
      version: '1.0.0',
      description: 'Documentação da API do projeto',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },
  apis: ['./src/routes/*.js'], // Arquivos onde estão suas rotas
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
