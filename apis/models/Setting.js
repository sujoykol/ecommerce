module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Setting", {
    site_name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    site_title: {
      type: DataTypes.STRING
    },
    site_description: {
      type: DataTypes.TEXT
    },
    email: {
      type: DataTypes.STRING,
      validate: { isEmail: true }
    },
    contact_number: {
      type: DataTypes.STRING
    },
    address: {
      type: DataTypes.TEXT
    },
    logo: {
      type: DataTypes.STRING
    },
    favicon: {
      type: DataTypes.STRING
    },
    facebook_link: {
      type: DataTypes.STRING,
      validate: { isUrl: true }
    },
    twitter_link: {
      type: DataTypes.STRING,
      validate: { isUrl: true }
    },
    instagram_link: {
      type: DataTypes.STRING,
      validate: { isUrl: true }
    },
    linkedin_link: {
      type: DataTypes.STRING,
      validate: { isUrl: true }
    }
  }, {
    tableName: "settings",
    timestamps: true // ✅ will create createdAt & updatedAt
  });
};
