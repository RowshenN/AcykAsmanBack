var Sequelize = require("sequelize");
const Op = Sequelize.Op;
const { About } = require("../../models/index.js");

const fs = require("fs");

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

  About.findAll({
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
  const data = await About.findOne({ where: { id: id } });
  if (data) {
    About.findOne({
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
    res.send("BU ID boyuncha About yok!");
  }
};

const create = async (req, res) => {
  const { name_tm, name_ru, name_en, text_tm, text_ru, text_en } = req.body;

  About.create({
    name_tm,
    name_ru,
    name_en,
    text_tm,
    text_ru,
    text_en,
  })
    .then(async (data) => {
      res.json(data);
    })
    .catch((err) => {
      console.log(err);
      res.json("create About:", err);
    });
};

const update = async (req, res) => {
  const { name_tm, name_ru, name_en, text_tm, text_ru, text_en, order, id } =
    req.body;

  const data = await About.findOne({ where: { id: id } });
  if (!data) {
    res.json("Bu Id boyuncha About yok!");
  } else {
    About.update(
      {
        name_tm,
        name_ru,
        name_en,
        text_tm,
        text_ru,
        text_en,
        order,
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
        res.json("update About:", err);
      });
  }
};

const Delete = async (req, res) => {
  const { id } = req.params;
  const data = await About.findOne({ where: { id } });
  if (data) {
    About.update(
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
    res.json("Bu Id Boyuncha About yok!");
  }
};

const unDelete = async (req, res) => {
  const { id } = req.params;
  const data = await About.findOne({ where: { id } });
  if (data) {
    About.update(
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
    res.json("Bu Id Boyuncha About yok!");
  }
};

const Destroy = async (req, res) => {
  const { id } = req.params;
  const data = await About.findOne({ where: { id } });
  if (data) {
    About.destroy({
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
    res.json("Bu Id Boyuncha About yok!");
  }
};
exports.getAll = getAll;
exports.getOne = getOne;
exports.create = create;
exports.update = update;
exports.Delete = Delete;
exports.unDelete = unDelete;
exports.Destroy = Destroy;
