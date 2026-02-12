const { Model, DataTypes } = require('sequelize');

class Product extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        slug: DataTypes.STRING,
        description: DataTypes.TEXT,
        price: DataTypes.FLOAT,
        price_with_discount: DataTypes.FLOAT,
        enabled: DataTypes.BOOLEAN
      },
      {
        sequelize,
        tableName: 'products',
        underscored: true,
        timestamps: true
      }
    );
  }
}

module.exports = Product;
