"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Banner extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Banner.init(
    {
      title_tm: DataTypes.STRING,
      title_ru: DataTypes.STRING,
      title_en: DataTypes.STRING,
      text_tm: DataTypes.TEXT,
      text_ru: DataTypes.TEXT,
      text_en: DataTypes.TEXT,
      link: DataTypes.TEXT,
      type: DataTypes.STRING,
      order: DataTypes.INTEGER,
      img: DataTypes.TEXT,
      deleted: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: "Banner",
    }
  );
  return Banner;
};
