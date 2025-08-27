var Sequelize = require("sequelize");
const Op = Sequelize.Op;
const { Subscribe } = require("../../models/index.js");

const fs = require("fs");
const { SendMail } = require("../functions/mailSend.js");

const getAll = async (req, res) => {
  const { name } = req.query;

  const Title =
    name &&
    (name?.length > 0
      ? {
          [Op.or]: [
            { name: { [Op.iLike]: `%${name}%` } },
            { email: { [Op.iLike]: `%${name}%` } },
          ],
        }
      : null);

  Subscribe.findAll({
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
  const data = await Subscribe.findOne({ where: { id: id } });
  if (data) {
    res.json(data);
  } else {
    res.send("BU ID boyuncha Subscribe yok!");
  }
};

const create = async (req, res) => {
  const { name, email } = req.body;

  Subscribe.create({
    name,
    email,
  })
    .then(async (data) => {
      res.json(data);
    })
    .catch((err) => {
      console.log(err);
      res.json("create Subscribe:", err);
    });
};

const update = async (req, res) => {
  const { title, name, email, text, id } = req.body;

  const data = await Subscribe.findOne({ where: { id: id } });
  if (!data) {
    res.json("Bu Id boyuncha Subscribe yok!");
  } else {
    Subscribe.update(
      {
        name,
        email,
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
        res.json("update Subscribe:", err);
      });
  }
};

const Destroy = async (req, res) => {
  const { id } = req.params;
  const data = await Subscribe.findOne({ where: { id } });
  if (data) {
    Subscribe.destroy({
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
    res.json("Bu Id Boyuncha Subscribe yok!");
  }
};

const sendToPerson = async (req, res) => {
  const { email, subject, text } = req.body;
  const data = await Subscribe.findOne({ where: { email } });
  if (data) {
    await SendMail({
      email: data.email,
      subject: subject,
      text: text,
    });
    res.json("ugradyldy");
  } else {
    res.json("Bu Id Boyuncha Subscribe email yok!");
  }
};

const sendToPeople = async (req, res) => {
  const { subject, text } = req.body;

  const data = await Subscribe.findAll();

  data?.map((item) => {
    SendMail({
      email: item.email,
      subject: subject,
      text: text,
    });
  });

  res.json("ugradyldy");
};

exports.sendToPerson = sendToPerson;
exports.sendToPeople = sendToPeople;
exports.getAll = getAll;
exports.getOne = getOne;
exports.create = create;
exports.update = update;
exports.Destroy = Destroy;
