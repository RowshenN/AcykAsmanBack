var Sequelize = require("sequelize");
const Op = Sequelize.Op;
const { Contact } = require("../../models/index.js");

const fs = require("fs");

const getAll = async (req, res) => {
  const { name } = req.query;

  const Title =
    name &&
    (name?.length > 0
      ? {
          [Op.or]: [
            { title: { [Op.iLike]: `%${name}%` } },
            { name: { [Op.iLike]: `%${name}%` } },
            { email: { [Op.iLike]: `%${name}%` } },
            { text: { [Op.iLike]: `%${name}%` } },
          ],
        }
      : null);

  Contact.findAll({
    where: {
      [Op.and]: [Title],
    },
    order: [["id", "ASC"]],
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
  const data = await Contact.findOne({ where: { id: id } });
  if (data) {
    res.json(data);
  } else {
    res.send("BU ID boyuncha Contact yok!");
  }
};

const create = async (req, res) => {
  const { title, name, email, text } = req.body;

  Contact.create({
    title,
    name,
    email,
    text,
  })
    .then(async (data) => {
      res.json(data);
    })
    .catch((err) => {
      console.log(err);
      res.json("create Contact:", err);
    });
};

const update = async (req, res) => {
  const { title, name, email, text, id } = req.body;

  const data = await Contact.findOne({ where: { id: id } });
  if (!data) {
    res.json("Bu Id boyuncha Contact yok!");
  } else {
    Contact.update(
      {
        title,
        name,
        email,
        text,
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
        res.json("update Contact:", err);
      });
  }
};

const Destroy = async (req, res) => {
  const { id } = req.params;
  const data = await Contact.findOne({ where: { id } });
  if (data) {
    Contact.destroy({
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
    res.json("Bu Id Boyuncha Contact yok!");
  }
};
exports.getAll = getAll;
exports.getOne = getOne;
exports.create = create;
exports.update = update;
exports.Destroy = Destroy;
