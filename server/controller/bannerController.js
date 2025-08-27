var Sequelize = require("sequelize");
const { Banner } = require("../../models/index.js");
const Op = Sequelize.Op;
const fs = require("fs");
const { upl } = require("../functions/fileUploads.js");

const getAll = async (req, res) => {
  const { type, order, deleted, name } = req.query;
  const Type = type && type ? { type: type } : null;

  const Title =
    name &&
    (name?.length > 0
      ? {
          [Op.or]: [
            { title_tm: { [Op.iLike]: `%${name}%` } },
            { title_ru: { [Op.iLike]: `%${name}%` } },
            { title_en: { [Op.iLike]: `%${name}%` } },
            { text_tm: { [Op.iLike]: `%${name}%` } },
            { text_ru: { [Op.iLike]: `%${name}%` } },
            { text_en: { [Op.iLike]: `%${name}%` } },
          ],
        }
      : null);

  const Order = order
    ? order == 1
      ? ["order", "ASC"]
      : ["order", "DESC"]
    : ["order", "ASC"];

  const Deleted =
    deleted &&
    (deleted
      ? {
          deleted: deleted,
        }
      : {
          deleted: false,
        });

  Banner.findAll({
    order: [Order],
    where: { [Op.and]: [Title, Type, Deleted] },
  })
    .then((data) => {
      res.json(data);
    })
    .catch((err) => {
      console.log(err);
      res.json({ error: err });
    });
};

const getOne = async (req, res) => {
  const { id } = req.params;
  const data = await Banner.findOne({ where: { id: id } });
  if (data) {
    Banner.findOne({
      where: {
        id: id,
      },
    })
      .then((data) => {
        res.json(data);
      })
      .catch((err) => {
        console.log(err);
        res.json({ error: err });
      });
  } else {
    res.send("BU ID boyuncha Banner yok!");
  }
};

const create = async (req, res) => {
  const {
    title_tm,
    title_ru,
    title_en,
    text_tm,
    text_ru,
    text_en,
    link,
    type,
  } = req.body;

  const files =
    req.files.img.constructor === Array ? req.files.img : [req.files.img];
  console.log("filessss>>>>>>", typeof files);
  console.log("files", files);

  let img = "";

  if (files?.length > 0) {
    img = await upl(files[0], "banner");
  }

  Banner.create({
    title_tm,
    title_ru,
    title_en,
    text_tm,
    text_ru,
    text_en,
    link,
    type,
    img,
  })
    .then(async (data) => {
      res.json(data);
    })
    .catch((err) => {
      console.log(err);
      res.json("create Banner:", err);
    });
};

const update = async (req, res) => {
  const {
    id,
    title_tm,
    title_ru,
    title_en,
    text_tm,
    text_ru,
    text_en,
    link,
    type,
    order,
    deleted,
  } = req.body;

  const files =
    req?.files?.img.constructor === Array ? req?.files?.img : [req?.files?.img];
  console.log("filessss>>>>>>", typeof files);
  console.log("files", files);

  let img = "";

  if (files?.length > 0) {
    img = await upl(files[0], "banner");
  }

  const data = await Banner.findOne({ where: { id: id } });
  if (!data) {
    res.json("Bu Id boyuncha Banner yok!");
  } else {
    img.length > 0 && fs.unlink(data.img, (err) => console.log(err));
    Banner.update(
      {
        title_tm,
        title_ru,
        title_en,
        text_tm,
        text_ru,
        text_en,
        link,
        type,
        order,
        deleted,
        img: img.length > 0 ? img : data.img,
      },
      {
        where: {
          id: id,
        },
      }
    )
      .then(async (data) => {
        res.json("updated");
      })
      .catch((err) => {
        console.log(err);
        res.json("update Banner:", err);
      });
  }
};

const Destroy = async (req, res) => {
  const { id } = req.params;
  let data = await Banner.findOne({ where: { id } });
  if (data) {
    data.img.length > 0 && fs.unlink(data.img, (err) => console.log(err));

    Banner.destroy({
      where: {
        id,
      },
    })
      .then(() => {
        res.json("destroyed!");
      })
      .catch((err) => {
        console.log(err);
        res.json({ err: err });
      });
  } else {
    res.json("Bu Id Boyuncha Banner yok!");
  }
};
exports.getAll = getAll;
exports.getOne = getOne;
exports.create = create;
exports.update = update;
exports.Destroy = Destroy;
