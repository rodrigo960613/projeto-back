const { Model, DataTypes } = require('sequelize');

class ProductCategory extends Model {
  static init(sequelize) {
    super.init(
      {
        product_id: DataTypes.INTEGER,
        category_id: DataTypes.INTEGER,
      },
      {
        sequelize,
        tableName: 'product_categories',
        timestamps: false,
        underscored: true,
      }
    );
  }
}

module.exports = ProductCategory;
