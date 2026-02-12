const Sequelize = require('sequelize');
const dbConfig = require('../config/database');

const Product = require('./Product');
const Category = require('./Category');
const ProductImage = require('./ProductImage');
const User = require('./User');

const connection = new Sequelize(dbConfig);

// inicializa os models
User.init(connection);
Product.init(connection);
Category.init(connection);
ProductImage.init(connection);

// relacionamentos (se existirem)
Product.associate && Product.associate(connection.models);
Category.associate && Category.associate(connection.models);
ProductImage.associate && ProductImage.associate(connection.models);

module.exports = connection;
