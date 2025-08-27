var Sequelize = require("sequelize");
const Op = Sequelize.Op;
const { Service, Img, Video } = require("../../models/index.js");

const fs = require("fs");
const { upl } = require("../functions/fileUploads.js");

const getAll = async (req, res) => {
  const { name, order, deleted } = req.query;

  const Title =
    name &&
    (name?.length > 0
      ? {
          [Op.or]: [
            { name_tm: { [Op.iLike]: `%${name}%` } },
            { name_ru: { [Op.iLike]: `%${name}%` } },
            { name_en: { [Op.iLike]: `%${name}%` } },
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

  Service.findAll({
    include: [{ model: Img }, { model: Video }],
    where: {
      [Op.and]: [Title, Deleted],
    },
    order: [Order],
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
  const data = await Service.findOne({
    include: [{ model: Img }, { model: Video }],
    where: { id: id },
  });
  if (data) {
    res.json(data);
  } else {
    res.send("BU ID boyuncha Service yok!");
  }
};

const create = async (req, res) => {
  const { name_tm, name_ru, name_en, text_tm, text_ru, text_en, date } =
    req.body;

  const files =
    req.files.img.constructor === Array ? req.files.img : [req.files.img];
  console.log("filessss>>>>>>", typeof files);
  console.log("files", files);

  let img = "";

  if (files?.length > 0) {
    img = await upl(files[0], "service");
  }

  Service.create({
    name_tm,
    name_ru,
    name_en,
    text_tm,
    text_ru,
    text_en,
    date,
  })
    .then(async (data) => {
      res.json(data);
    })
    .catch((err) => {
      console.log(err);
      res.json("create Service:", err);
    });
};

const update = async (req, res) => {
  const {
    name_tm,
    name_ru,
    name_en,
    text_tm,
    text_ru,
    text_en,
    order,
    date,
    deleted,
    id,
  } = req.body;

  const files =
    req.files.img.constructor === Array ? req.files.img : [req.files.img];
  console.log("filessss>>>>>>", typeof files);
  console.log("files", files);

  let img = "";

  if (files?.length > 0) {
    img = await upl(files[0], "service");
  }

  const data = await Service.findOne({ where: { id: id } });
  if (!data) {
    res.json("Bu Id boyuncha Service yok!");
  } else {
    Service.update(
      {
        name_tm,
        name_ru,
        name_en,
        text_tm,
        text_ru,
        text_en,
        order,
        date,
        deleted,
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
        res.json("update Service:", err);
      });
  }
};

const Delete = async (req, res) => {
  const { id } = req.params;
  const data = await Service.findOne({ where: { id } });
  if (data) {
    Service.update(
      {
        deleted: true,
      },
      {
        where: {
          id,
        },
      }
    )
      .then(() => {
        res.json("deleted!");
      })
      .catch((err) => {
        console.log(err);
        res.json({ err: err });
      });
  } else {
    res.json("Bu Id Boyuncha Service yok!");
  }
};

const unDelete = async (req, res) => {
  const { id } = req.params;
  const data = await Service.findOne({ where: { id } });
  if (data) {
    Service.update(
      {
        deleted: false,
      },
      {
        where: {
          id,
        },
      }
    )
      .then(() => {
        res.json("deleted!");
      })
      .catch((err) => {
        console.log(err);
        res.json({ err: err });
      });
  } else {
    res.json("Bu Id Boyuncha Service yok!");
  }
};

const Destroy = async (req, res) => {
  const { id } = req.params;
  const data = await Service.findOne({ where: { id } });
  if (data) {
    Service.destroy({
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
    res.json("Bu Id Boyuncha Service yok!");
  }
};
exports.getAll = getAll;
exports.getOne = getOne;
exports.create = create;
exports.update = update;
exports.Delete = Delete;
exports.unDelete = unDelete;
exports.Destroy = Destroy;
