module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Slider", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
    },
     status:{
    type: DataTypes.INTEGER,
    defaultValue: 1, // 1 for active, 0 for inactive
  },
  }, {
    timestamps: false  // 🚫 disables createdAt and updatedAt
  });
};
