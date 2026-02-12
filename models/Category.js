const { Model, DataTypes } = require('sequelize');

class Category extends Model {
  static init(sequelize) {
    super.init(
      {
        name: DataTypes.STRING,
        slug: DataTypes.STRING
      },
      {
        sequelize,
        tableName: 'categories',
        underscored: true, 
        timestamps: true  
      }
    );
  }
}

module.exports = Category;
