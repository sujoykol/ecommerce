// models/subcategory.js
module.exports = (sequelize, DataTypes) => {
  const SubCategory = sequelize.define("SubCategory", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
   status: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 1, // 1 = Active, 0 = Inactive
    },
  });

  return SubCategory;
};