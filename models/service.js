"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Service extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models.Img);
      this.hasMany(models.Video);
    }
  }
  Service.init(
    {
      name_tm: DataTypes.STRING,
      name_ru: DataTypes.STRING,
      name_en: DataTypes.STRING,
      text_tm: DataTypes.TEXT,
      text_ru: DataTypes.TEXT,
      text_en: DataTypes.TEXT,
      order: DataTypes.INTEGER,
      deleted: DataTypes.BOOLEAN,
      date: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Service",
    }
  );
  return Service;
};
