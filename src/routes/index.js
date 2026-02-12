const express = require('express');

const ProductController = require('../controllers/ProductController');
const ProductImageController = require('../controllers/ProductImageController');
const CategoryController = require('../controllers/CategoryController');
const AuthController = require('../controllers/AuthController');

const routes = express.Router();

/**
 * ==========================
 *          PRODUTOS
 * ==========================
 */

/**
 * @swagger
 * tags:
 *   - name: Produtos
 *     description: Gerenciamento de produtos
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Lista todos os produtos
 *     tags: [Produtos]
 *     responses:
 *       200:
 *         description: Lista de produtos
 */
routes.get('/products', ProductController.index);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Busca produto por ID
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Produto encontrado
 *       404:
 *         description: Produto não encontrado
 */
routes.get('/products/:id', ProductController.show);

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Cria um produto
 *     tags: [Produtos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               price_with_discount:
 *                 type: number
 *               enabled:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Produto criado
 */
routes.post('/products', ProductController.store);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Atualiza um produto
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Produto atualizado
 */
routes.put('/products/:id', ProductController.update);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Deleta um produto
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Produto deletado
 */
routes.delete('/products/:id', ProductController.delete);



/**
 * ==========================
 *        CATEGORIAS
 * ==========================
 */

/**
 * @swagger
 * tags:
 *   - name: Categorias
 *     description: Gerenciamento de categorias
 */

routes.get('/categories', CategoryController.index);
routes.get('/categories/:id', CategoryController.show);
routes.post('/categories', CategoryController.store);
routes.put('/categories/:id', CategoryController.update);
routes.delete('/categories/:id', CategoryController.delete);



/**
 * ==========================
 *      IMAGENS PRODUTO
 * ==========================
 */

/**
 * @swagger
 * tags:
 *   - name: Imagens
 *     description: Gerenciamento de imagens de produtos
 */

routes.get('/products/:id/images', ProductImageController.index);
routes.post('/products/:id/images', ProductImageController.store);
routes.put('/product-images/:id', ProductImageController.update);
routes.delete('/products/:productId/images/:imageId', ProductImageController.delete);



/**
 * ==========================
 *         AUTH
 * ==========================
 */

/**
 * @swagger
 * tags:
 *   - name: Auth
 *     description: Autenticação de usuários
 */

routes.post('/register', AuthController.register);
routes.post('/login', AuthController.login);


module.exports = routes;
