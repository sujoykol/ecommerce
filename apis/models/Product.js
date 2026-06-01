module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Product", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    detail: {
      type: DataTypes.TEXT,
    },
    image: {
      type: DataTypes.STRING,
    },
    categoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  brandId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  status:{
    type: DataTypes.INTEGER,
    defaultValue: 1, // 1 for active, 0 for inactive
  },
  featured: {
  type: DataTypes.TINYINT,
  allowNull: false,
  defaultValue: 0
}

  });
};


